import { Component } from '@angular/core';
import { DocsPageHeader } from '../../shared/docs-page-header';
import { RouterLink } from '@angular/router';
import { CodeBlock } from '../../shared/code-block';

@Component({
  selector: 'app-docs-spec-v1-protocol',
  imports: [DocsPageHeader, RouterLink, CodeBlock],
  template: `
    <app-docs-page-header eyebrow="规范 v1.0" heading="协议规范（v1.0）">
      v1.0 是当前版本。本页是协议规范的中文参考：信封、消息字段、surface 生命周期、
      组件模型、绑定与错误码。概念解释见<a routerLink="/docs/concepts">核心概念</a>， 逐字段示例见<a
        routerLink="/docs/messages"
        >消息参考</a
      >，原文见
      <a href="https://a2ui.org/specification/v1.0-a2ui/" target="_blank" rel="noopener"
        >官方 Protocol Specification</a
      >。
    </app-docs-page-header>

    <div class="doc-prose">
      <h2 id="envelope">信封</h2>
      <p>
        每条智能体流式消息都是一个 JSON 对象：带 <code>version: "1.0"</code>，
        且恰好包含六个键之一：<code>createSurface</code>、<code>updateComponents</code>、<code>updateDataModel</code>、
        <code>deleteSurface</code
        >、<code>callRendererFunction</code>、<code>agentFunctionResponse</code>。 渲染器 →
        智能体方向定义四种消息：<code>action</code>、<code>callAgentFunction</code>、<code>rendererFunctionResponse</code>、<code>error</code>。
      </p>
      <p>
        <code>agent_to_renderer.json</code> 与 <code>common_types.json</code> 的 wire schema
        与目录无关，只校验消息信封：<code>Component</code> 对照
        <code>ComponentCommon</code> 校验基础属性，并要求 <code>component</code> 判别字段存在且不为
        <code>"Surface"</code>；<code>FunctionCall</code> 校验调用信封（<code>@index</code>，或非
        <code>@</code> 开头的 <code>@call</code> 加可选 <code>catalogId</code> 与
        <code>args</code>）。 多目录渲染器按组件/函数各自解析到的目录（<code>@catalogId</code> /
        <code>catalogId</code> 或 surface 默认目录）对照该目录的 <code>$defs/anyComponent</code> /
        <code>$defs/anyFunction</code> 校验；单目录校验器则把目录的这两个联合定义组合到
        <code>Component</code> 与 <code>FunctionCall</code> 上。
        一轮智能体回合的结束由传输层信号表示，不属于协议消息。
      </p>
      <app-code lang="json" label="最小信封示例" [code]="envelopeJson" />

      <h2 id="agent-messages">智能体 → 渲染器</h2>
      <table>
        <thead>
          <tr>
            <th scope="col">消息</th>
            <th scope="col">必填</th>
            <th scope="col">可选与语义</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><code>createSurface</code></td>
            <td><code>surfaceId</code></td>
            <td>
              <code>catalogId</code>（surface 默认目录）、<code>sendDataModel</code>（默认
              false）、<code>components</code>（初始树）、<code>dataModel</code>（初始模型）、<code>metadata.extensions</code>。隐式实例化规范
              <code>Surface</code> 容器（<code>child: "root"</code>）；v1.0 的
              <code>createSurface</code> 携带
              <code>theme</code> 在严格校验模式下无效，宽松模式下渲染器会忽略未知的
              <code>theme</code> 字段而不报错。两者同时存在时先应用数据模型。
            </td>
          </tr>
          <tr>
            <td><code>updateComponents</code></td>
            <td><code>surfaceId</code>、<code>components</code></td>
            <td>
              扁平邻接表；<code>id: "root"</code> 的组件挂到 Surface 下。<code>surfaceId</code>
              必须匹配活跃 surface；缺失引用渲染为占位。
            </td>
          </tr>
          <tr>
            <td><code>updateDataModel</code></td>
            <td><code>surfaceId</code>、<code>value</code></td>
            <td>
              <code>path</code>（JSON Pointer，默认 <code>/</code>）。upsert 语义；<code>null</code>
              删除键；省略 path 或 <code>/</code> 替换整个模型。<code>surfaceId</code>
              必须匹配活跃 surface；路径会归一化（折叠连续斜杠、去除非根路径末尾斜杠，相对上下文中的
              <code>""</code> 或 <code>.</code> 表示当前作用域），根路径 <code>/</code>
              可用任意 JSON 值（包括原始值或数组）替换内存中的数据模型根。
            </td>
          </tr>
          <tr>
            <td><code>deleteSurface</code></td>
            <td><code>surfaceId</code></td>
            <td>
              移除 surface 及其组件与数据。删除未知或已删除的 <code>surfaceId</code> 是
              no-op，不得报错；删除后 <code>surfaceId</code> 可在后续
              <code>createSurface</code> 中复用。
            </td>
          </tr>
          <tr>
            <td><code>callRendererFunction</code></td>
            <td><code>functionCallId</code>、<code>callFunction</code></td>
            <td>
              <code>surfaceId</code> 可选（省略时在隔离的空根模型
              <code>&#123;&#125;</code> 中求值）。<code>callFunction</code> 含
              <code>@call</code>、<code>catalogId</code>（必填）、<code>args</code>。仅
              <code>allowedCallers</code> 为 <code>agentOnly</code> /
              <code>rendererOrAgent</code> 的函数可被调用；渲染器必须回
              <code>rendererFunctionResponse</code>，即使返回 void（<code>returnType</code> 为
              <code>void</code> 时成功响应必须带 <code>"value": null</code>）。目标函数为
              <code>rendererOnly</code>、参数 schema 校验失败或未注册时立即以
              <code>INVALID_FUNCTION_CALL</code> 拒绝；参数解析或执行期间求值的嵌套
              <code>@call</code> / <code>$&#123;...&#125;</code> 若为
              <code>rendererOnly</code> 同样拒绝。静态嵌套
              <code>@call</code> 在执行任何参数表达式前检查（嵌套超过最大求值深度时以
              <code>EXECUTION_ERROR</code> 失败关闭）；一般结构/数据模型遍历深度默认
              50，嵌套表达式求值默认 100。目录中声明
              <code>requiresUserActivation: true</code> 的函数必须设
              <code>allowedCallers: "rendererOnly"</code>，否则目录加载时被拒绝。
            </td>
          </tr>
          <tr>
            <td><code>agentFunctionResponse</code></td>
            <td><code>functionCallId</code></td>
            <td>
              <code>value</code> 与 <code>error</code>（<code>code</code> +
              <code>message</code>）恰好其一；<code>returnType</code> 为
              <code>void</code> 的函数成功时必须返回 <code>"value": null</code>。
            </td>
          </tr>
        </tbody>
      </table>

      <h2 id="renderer-messages">渲染器 → 智能体</h2>
      <table>
        <thead>
          <tr>
            <th scope="col">消息</th>
            <th scope="col">语义</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><code>action</code></td>
            <td>
              用户交互派发：<code>name</code>、<code>surfaceId</code>、<code>sourceComponentId</code>、<code>timestamp</code>，可选
              <code>userMessage</code
              >（DynamicString）、<code>context</code>、<code>metadata</code>，以及可选
              <code>catalogId</code>（当触发交互的组件属于 surface 默认目录之外的目录时发出）。
            </td>
          </tr>
          <tr>
            <td><code>callAgentFunction</code></td>
            <td>
              渲染器发起的函数调用，以 <code>functionCallId</code> 关联响应；<code
                >callFunction</code
              >
              必须是解析后的智能体函数调用（保留的
              <code>@</code> 前缀系统函数不得路由给智能体，渲染器必须把
              <code>catalogId</code> 设为解析到的目录）。
            </td>
          </tr>
          <tr>
            <td><code>rendererFunctionResponse</code></td>
            <td>
              <code>functionCallId</code> + <code>value</code> / <code>error</code> 恰好其一；<code
                >returnType</code
              >
              为 <code>void</code> 的函数成功时 <code>value</code> 为 <code>null</code>。
            </td>
          </tr>
          <tr>
            <td><code>error</code></td>
            <td>
              渲染器错误；<code>functionCallId</code> 与 <code>surfaceId</code> 在 wire
              上互斥；<code>surfaceId</code> 可用空串 <code>""</code>
              作为不关联具体 surface 的信封级错误哨兵。
            </td>
          </tr>
        </tbody>
      </table>
      <p>
        开启 <code>sendDataModel</code> 后，每条渲染器出站消息附带完整数据模型（按
        <code>surfaceId</code> 标记， schema 为
        <code>renderer_data_model.json</code>），只投递给拥有该 surface 的智能体。
      </p>

      <h2 id="lifecycle">surface 生命周期</h2>
      <ul>
        <li>
          <code>createSurface</code> 必须先于 <code>updateComponents</code> /
          <code>updateDataModel</code>。
        </li>
        <li>
          <code>surfaceId</code> 只需在当前活跃 surface 中唯一；重复创建活跃 surface 是
          <code>INTEGRITY_ERROR</code>。经 <code>deleteSurface</code>
          删除后可复用（编排器可加前缀或 UUID 防冲突）。
        </li>
        <li>
          <code>deleteSurface</code> 删除未知或已删除的 <code>surfaceId</code> 是 no-op，不得报错。
        </li>
        <li><code>surfaceId</code> 与默认 <code>catalogId</code> 创建后固定；要改只能删除重建。</li>
        <li>规范 <code>Surface</code> 容器不能通过 <code>updateComponents</code> 修改。</li>
        <li>
          恰好一个 <code>root</code> 组件；<code>root</code> 到达前的更新被缓冲，不产生可见效果。
        </li>
      </ul>

      <h2 id="transport">传输契约与流式</h2>
      <ul>
        <li>
          传输必须保证：按序可靠投递、消息 framing（JSONL / WebSocket 帧 /
          SSE）、元数据支持；可选双向返回通道（<code>action</code> 与
          <code>error</code>、渲染器发起的 <code>callAgentFunction</code>，以及对智能体调用的
          <code>rendererFunctionResponse</code>）。
        </li>
        <li>
          渲染器把流中每个 JSON
          对象当作独立消息，渐进渲染：未解析的路径与引用渲染为空或占位，而不是报错。
        </li>
        <li>
          批量消息按到达顺序派发；同步 surface 变更先于其后的 RPC
          信封生效；异步函数执行不阻塞后续信封。
        </li>
        <li>官方绑定：AG-UI（Agent–User Interaction）、A2A、MCP；其余传输只要满足契约即可。</li>
      </ul>

      <h2 id="component">组件模型</h2>
      <p>
        UI 是邻接表：组件对象带 <code>id</code>、<code>component</code> 与目录属性，父子关系用 id
        引用， 渲染器维护 id → 组件映射并在渲染时重建树。组合校验规则：
      </p>
      <ul>
        <li>
          目录可声明 <code>allowedParents</code> / <code>allowedChildren</code>；违规放置报
          <code>UNALLOWED_PARENT</code> / <code>UNALLOWED_CHILD</code>。
        </li>
        <li>
          标识符遵循 UAX
          #31：<code>^[\\p&#123;XID_Start&#125;_][\\p&#123;XID_Continue&#125;]*$</code>；<code
            >Surface</code
          >
          是保留类型，目录不得定义。因为 <code>common_types.json</code> 在
          <code>ComponentId</code> 与 <code>Extensions</code> 上内嵌了 ECMA-262 Unicode
          属性转义模式，求值已发布 schema 的 JSON Schema 校验器必须支持
          <code>\\p&#123;XID_Start&#125;</code> 与 <code>\\p&#123;XID_Continue&#125;</code>（例如
          Ajv，或 Python 的 <code>regex</code> 包而非标准库 <code>re</code>）。
        </li>
        <li>
          单 <code>@</code> 前缀键为协议保留；字面 <code>@</code> 键用双写转义（<code>@@path</code>
          → <code>@path</code>）；未知单 <code>@</code> 键必须拒绝。
        </li>
        <li>
          目录的 <code>$defs</code> 必须包含 <code>anyComponent</code> / <code>anyFunction</code>
          联合定义（分别联合目录顶层的组件与函数定义）。目录定义必须自包含，只允许本地
          <code>#/...</code> 引用，不得跨目录 <code>$ref</code>（例如引用
          <code>catalogs/basic/catalog.json#/$defs/anyFunction</code
          >）；要复用基础目录函数，请同时注册基础目录与自定义目录（多目录组合），并在调用上指定
          <code>catalogId</code>。
        </li>
      </ul>

      <h2 id="binding">绑定与作用域</h2>
      <p>
        动态值接受字面量、<code>&#123;"@path": "..."&#125;</code>（JSON Pointer）或
        <code>&#123;"@call": "...", "args": &#123;...&#125;&#125;</code>；
        <code>ChildList</code> 支持静态 id 数组或
        <code>&#123;componentId, path&#125;</code> 模板。绝对路径以 <code>/</code> 开头，
        相对路径在集合模板作用域内解析。路径会归一化：折叠连续斜杠（<code>//user//name</code> →
        <code>/user/name</code>）、去除非根路径末尾斜杠（<code>/user/</code> →
        <code>/user</code>），相对上下文中的 <code>""</code> 或
        <code>.</code> 表示当前作用域（根作用域时为
        <code>/</code>）。输入组件双向绑定本地模型，首次写入即创建路径，action 触发前不发往智能体。
        完整规则与示例见<a routerLink="/docs/data-binding">数据模型与绑定</a>。
      </p>
      <ul>
        <li>
          <code>DynamicString</code> 解析为非字符串且非 <code>null</code> 的值时：布尔转为
          <code>"true"</code> / <code>"false"</code>，数字按 ECMAScript
          <code>Number.prototype.toString</code> 规则格式化，普通对象与数组序列化为紧凑 JSON。
        </li>
        <li>
          <code>$&#123;...&#125;</code> 表达式参数可以是字面量（带引号字符串、数字、布尔值或
          <code>null</code>）或嵌套表达式。因为 <code>$&#123;...&#125;</code> 语法无法指定
          <code>catalogId</code>，其中的非系统函数调用（含参数里的嵌套调用）都解析到外层
          <code>formatString</code> 调用解析到的目录；保留的 <code>@</code> 前缀系统函数（如
          <code>$&#123;@index()&#125;</code>）不属于任何目录。
        </li>
        <li>
          <code>CheckRule.condition</code> 求值为 <code>valid: false</code> 的
          <code>ValidationResult</code> 时：若条件是 <code>FunctionCall</code> 且提供了
          <code>CheckRule.message</code>，则 <code>CheckRule.message</code> 覆盖
          <code>ValidationResult.message</code>，否则使用
          <code>ValidationResult.message</code>；若条件是
          <code>DataBinding</code>（<code>@path</code>），<code>ValidationResult.message</code>
          优先，缺失时回退到 <code>CheckRule.message</code>；<code>severity</code> 省略时默认为
          <code>"error"</code>。
        </li>
        <li>
          在模板迭代之外调用 <code>@index</code> 的错误类别取决于求值阶段：非模板组件中的静态
          <code>&#123;"@call": "@index"&#125;</code> 在校验期报
          <code>VALIDATION_FAILED</code>；<code>formatString</code> 中插值的
          <code>$&#123;@index()&#125;</code>（或经 <code>@path</code> 解析）在运行时报
          <code>EXPRESSION_ERROR</code>；<code>callRendererFunction</code> 中直接或嵌套的
          <code>@index</code> 以 <code>EXECUTION_ERROR</code> 出现在
          <code>rendererFunctionResponse.error</code> 中。
        </li>
        <li>
          <code>regex</code> 使用可移植的 ECMAScript 子集（Unicode 模式、无 flags、search
          语义）：允许非嵌套的 lookahead，禁止反向引用、lookbehind、嵌套
          lookahead、命名组、<code>\\p&#123;...&#125;</code>、<code>\\cX</code>、旧式八进制转义与内联
          flags。匹配前执行静态安全检查：拒绝超过 256
          码点的模式、可空且可消费字符的子表达式被重复、零宽子表达式被无界或超过 16
          次重复、内部回溯歧义在迭代中放大超过 4096 次有界选择、累积分支因子超过 4096
          的重叠分支交替，以及相邻/链式量词在 4096 码点输入上最坏回溯超过 4096
          次有界选择或实现定义工作预算的模式（例如未锚定的 <code>.*a.*b</code> 被拒绝，锚定的
          <code>^.*foo.*bar$</code> 被接受）。超过 4096 码点的值不匹配，返回
          <code>&#123;"valid": false&#125;</code> 且不报错。
        </li>
      </ul>

      <h2 id="errors">错误码</h2>
      <table>
        <thead>
          <tr>
            <th scope="col">码</th>
            <th scope="col">含义</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><code>VALIDATION_FAILED</code></td>
            <td>入站消息或组件载荷未通过 schema 或结构校验（含 <code>path</code>）。</td>
          </tr>
          <tr>
            <td><code>UNALLOWED_PARENT</code> / <code>UNALLOWED_CHILD</code></td>
            <td>违反目录声明的父子放置约束（含 <code>path</code>）。</td>
          </tr>
          <tr>
            <td><code>INTEGRITY_ERROR</code></td>
            <td>状态完整性违规，例如创建重复的活跃 surfaceId 或更新未知 surface。</td>
          </tr>
          <tr>
            <td><code>CATALOG_NOT_FOUND</code></td>
            <td>
              消息级或 surface 级目录查找失败，例如 <code>createSurface</code> /
              <code>updateComponents</code> 引用未注册的 <code>catalogId</code>。
            </td>
          </tr>
          <tr>
            <td><code>CATALOG_ERROR</code></td>
            <td>运行时表达式级目录解析错误，例如函数调用在表达式求值期间无法解析目录。</td>
          </tr>
          <tr>
            <td><code>EXPRESSION_ERROR</code></td>
            <td>
              表达式解析、绑定或运行时求值错误（含路由的 agent 函数失败、<code
                >requiresUserActivation</code
              >
              或 <code>agentOnly</code> 运行时边界违规、不安全 regex 等）。
            </td>
          </tr>
          <tr>
            <td><code>EXECUTION_ERROR</code></td>
            <td>本地渲染器函数在 action 或 <code>callRendererFunction</code> 中执行失败。</td>
          </tr>
          <tr>
            <td><code>INVALID_FUNCTION_CALL</code></td>
            <td>
              格式错误或未授权的 <code>callRendererFunction</code> 请求，例如
              <code>allowedCallers: "rendererOnly"</code>、未知函数、未知目录或参数无效。
            </td>
          </tr>
          <tr>
            <td><code>UNKNOWN_FUNCTION</code></td>
            <td>
              智能体侧 <code>agentFunctionResponse.error</code> 中表示不认识所请求函数的错误码。
            </td>
          </tr>
          <tr>
            <td><code>RECURSION_LIMIT_EXCEEDED</code></td>
            <td>超过结构遍历深度（默认 50）或表达式嵌套深度（默认 100）。</td>
          </tr>
          <tr>
            <td><code>DATA_ERROR</code></td>
            <td>数据模型路径无效或数据变更错误。</td>
          </tr>
          <tr>
            <td><code>INVALID_ACTION</code></td>
            <td>格式错误或无法解析的 action 派发。</td>
          </tr>
          <tr>
            <td><code>INVALID_RESERVED_KEY</code></td>
            <td>
              组件或 <code>DynamicValue</code> 对象中未识别或位置错误的 <code>@</code> 前缀保留键。
            </td>
          </tr>
        </tbody>
      </table>
      <p>
        错误对象统一为 <code>code</code> + <code>message</code>；<code>surfaceId</code> 可选，空串
        <code>""</code> 表示不关联具体 surface 的信封级错误；<code>functionCallId</code> 与
        <code>surfaceId</code> 在 wire 上互斥。<code>agentOnly</code> 函数不得绑定到组件属性、<code
          >CheckRule.condition</code
        >
        表达式或渲染器 UI action：静态引用在校验期报 <code>VALIDATION_FAILED</code>，动态引用（<code
          >$&#123;...&#125;</code
        >
        插值或 <code>@path</code> 解析）在运行时报 <code>EXPRESSION_ERROR</code>；<code
          >requiresUserActivation</code
        >
        函数只能在用户手势内的 action 中运行。
      </p>

      <h2 id="loop">提示-生成-校验循环</h2>
      <p>
        Agent SDK 在服务端维护 surface
        状态，对每条出站消息做有状态校验；失败以标准错误格式返回给模型自纠，
        而不是把坏消息发给客户端：
      </p>
      <app-code lang="json" label="标准校验错误格式" [code]="validationErrorJson" />

      <h2 id="capabilities">能力与元数据</h2>
      <ul>
        <li>
          智能体能力：<code>supportedCatalogIds</code>、<code>acceptsInlineCatalogs</code>（默认
          false）。
        </li>
        <li>
          渲染器能力：<code>supportedCatalogIds</code>（必填，按渲染器偏好排序，首选在前）、<code>inlineCatalogs</code>（仅当智能体接受时提供）。
        </li>
        <li>
          能力经传输元数据或握手交换（A2A Agent Card、MCP initialization）；所有在用目录必须同一
          A2UI 规范版本。
        </li>
        <li>
          渲染器动态注册目录（例如通过
          <code>addCatalog</code>）时，新目录也会对协议版本兼容的所有当前活跃 surface 可用。
        </li>
        <li>
          目录解析顺序：组件 <code>@catalogId</code> / 调用 <code>catalogId</code> → surface 默认 →
          报错；不回退到能力里广告的其他目录。
        </li>
      </ul>
      <p>
        schema 文件清单见<a routerLink="/docs/spec-v1-schemas">JSON Schema</a>； 从 v0.9.1 迁移见<a
          routerLink="/docs/spec-v1-evolution"
          >演进指南</a
        >。
      </p>
    </div>
  `,
})
export class SpecV1ProtocolPage {
  protected readonly envelopeJson = `{
  "version": "1.0",
  "createSurface": {
    "surfaceId": "trip",
    "catalogId": "https://example.com/catalogs/travel/v1",
    "sendDataModel": true,
    "dataModel": {"flights": []}
  }
}`;
  protected readonly validationErrorJson = `{
  "code": "VALIDATION_FAILED",
  "message": "Component 'fare' references unknown component 'FlightOptionX' in catalog 'travel'",
  "surfaceId": "trip",
  "path": "/components/3"
}`;
}
