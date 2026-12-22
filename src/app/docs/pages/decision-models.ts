import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CodeBlock } from '../../shared/code-block';
import { DocsPageHeader } from '../../shared/docs-page-header';

@Component({
  selector: 'app-docs-decision-models',
  imports: [DocsPageHeader, RouterLink, CodeBlock],
  template: `
    <app-docs-page-header eyebrow="指南" heading="使用决策模型驱动 A2UI">
      使用实验性 Python 包 <code>a2ui-agent-experimental</code>，将 LLM
      构建界面时的布局决策交给专用决策模型， 以显著降低延迟并提升结构稳定性。
    </app-docs-page-header>

    <div class="doc-prose">
      <blockquote>
        <p>
          <strong>实验性功能：</strong><code>a2ui-agent-experimental</code> 仍处于实验阶段，API
          可能在后续版本调整。它是 Python 包，TypeScript 与 Dart Agent SDK
          暂不支持决策模型。<code>DecisionFormat</code>、<code>ToolPointerBinder</code>、<code
            >GatedTemplateEvaluator</code
          >
          与 <code>ProseSurfaceUpgrader</code> 只接受 v1.0 目录；<code>DecisionCascadeRouter</code>
          也接受 v0.9 / v0.9.1 目录。 生成的仍是标准 A2UI 消息，渲染器无需改动。
        </p>
      </blockquote>

      <h2 id="decisions">可以委托哪些决策？</h2>
      <p>
        LLM
        写界面时要连续做五个决策：是否需要界面、用哪些组件、如何布局、包含哪些可选组件、每个槽位填什么值。
        决策模型（如 Google 的 <code>gemini-decision-2</code> 或 TypeSafe 的
        <a href="https://docs.typesafe.ai/" target="_blank" rel="noopener">Jev</a
        >）一次调用就能回答一批强类型问题（是/否、单选、打分），并为每个答案附带概率。
        每项策略都是可选的，也可以自由组合，每加一项就从 LLM 手里拿走一个决策：
      </p>
      <table>
        <thead>
          <tr>
            <th scope="col">决策</th>
            <th scope="col">问题</th>
            <th scope="col">SDK 类</th>
            <th scope="col">变化</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>是否需要界面</td>
            <td>这一轮到底需不需要界面？</td>
            <td><code>DecisionCascadeRouter</code></td>
            <td>纯文本轮次不创建 surface，目录也不进提示词。</td>
          </tr>
          <tr>
            <td>组件选择</td>
            <td>需要哪些组件？</td>
            <td><code>DecisionCascadeRouter</code></td>
            <td>更小的目录进入提示词。</td>
          </tr>
          <tr>
            <td>模板选择</td>
            <td>界面如何布局？</td>
            <td><code>DecisionCascadeRouter</code> + 你的模板</td>
            <td>选中已注册的模板，而不是 LLM 自创布局。</td>
          </tr>
          <tr>
            <td>可选组件</td>
            <td>哪些可选组件出现？</td>
            <td><code>GatedTemplateEvaluator</code></td>
            <td>
              模板中标记 <code>a2ui_gate</code> / <code>a2ui_variant</code> 的组件被保留或移除。
            </td>
          </tr>
          <tr>
            <td>数据绑定</td>
            <td>哪个值填进哪个槽位？</td>
            <td><code>ToolPointerBinder</code></td>
            <td>每个槽位得到数据模型路径，LLM 不再重打值。</td>
          </tr>
          <tr>
            <td>组合</td>
            <td>全部五项</td>
            <td><code>DecisionCascadeRouter</code> + <code>DecisionFormat</code></td>
            <td>
              路由器在调用 LLM 前完成决策 1、2；<code>DecisionFormat</code>
              根据 LLM 写出的不含组件的小 JSON 块完成决策 3–5。
            </td>
          </tr>
        </tbody>
      </table>
      <p>
        界面内容（数据、标签与动作）在任何方案里都仍由 LLM 负责。配合<a routerLink="/docs/macros"
          >宏</a
        >时，LLM 可以只写参数（例如订单 ID），由服务端代码取数并填充组件。
      </p>

      <h2 id="combine">按场景选择策略</h2>
      <table>
        <thead>
          <tr>
            <th scope="col">你的情况</th>
            <th scope="col">策略</th>
            <th scope="col">运行时机</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>LLM 写界面，希望跳过不需要界面的轮次或少读组件</td>
            <td><code>DecisionCascadeRouter</code></td>
            <td>调用 LLM 之前</td>
          </tr>
          <tr>
            <td>有想复用而不是每轮重写的界面布局</td>
            <td>
              <code>DecisionFormat</code>（决策 3–5；加上 <code>DecisionCascadeRouter</code>
              覆盖 1、2）
            </td>
            <td>LLM 回复后，代替 LLM 写布局</td>
          </tr>
          <tr>
            <td>Agent 只回纯文本，想在回复旁加卡片</td>
            <td><code>ProseSurfaceUpgrader</code></td>
            <td>Agent 纯文本回复之后</td>
          </tr>
          <tr>
            <td>表单需要带判断的校验，例如“这个议程和发布会相关吗？”</td>
            <td>决策谓词（Decision Predicate）</td>
            <td>界面显示后，用户编辑字段时</td>
          </tr>
          <tr>
            <td>以上都不是，想自己提问</td>
            <td><code>ask()</code></td>
            <td>代码随时调用</td>
          </tr>
        </tbody>
      </table>
      <p>
        决策模型只会在你预先描述的模板、卡片、字段和问题之间做选择，这些描述就是它读到的全部内容，
        所以要像写目录一样认真。对于没有模板覆盖的开放式请求，保留 Express 或 Express 回退。
      </p>

      <h2 id="install">安装包</h2>
      <app-code lang="bash" [code]="installCode" />
      <p>
        包只依赖 <code>a2ui-core</code> 与 <code>a2ui-agent-sdk</code>。入口在使用时会发出
        <code>UserWarning</code>，设置 <code>A2UI_SUPPRESS_EXPERIMENTAL_FEATURE_WARNINGS=1</code>
        可静默。
      </p>

      <h2 id="connect">连接决策模型</h2>
      <p>
        <code>a2ui-agent-experimental</code> 通过统一的决策适配层对接不同后端（如 Gemini Decisions
        API 与 Jev），业务代码无需绑定单一供应商。仓库的
        <code>tools/decision_adapters</code> 提供两个服务的完整 HTTP 适配器（内部包，未发布到
        PyPI）；Gemini 适配器接受模型 ID 参数或读取 <code>GEMINI_DECISION_MODEL</code>（例如
        <code>gemini-decision-2</code>）：
      </p>
      <app-code lang="python" [code]="formatCode" />
      <p>
        适配器会按后端与模型 ID（如
        <code>gemini/gemini-decision-2</code>）套用为该模型拟合的概率校准曲线。
        为某个模型调好的阈值不能直接搬到另一个模型：换模型时请用自己流量里带标注的轮次重新核对
        <code>gate_threshold</code>、<code>min_template_confidence</code> 与
        <code>DecisionFormatConfig</code> 中的阈值。
      </p>

      <h2 id="decision-format">DecisionFormat 与组合</h2>
      <p>
        <code>DecisionFormat</code> 是一种<a routerLink="/docs/inference">推理格式</a>：LLM
        不再写组件，只写一个很小的 <code>DecisionBlock</code> JSON
        块，说明要展示什么、用户能做什么。 它负责决策
        3–5（模板选择、可选组件与数据绑定），把前两项留给
        <code>DecisionCascadeRouter</code>。默认情况下它不问 <code>prune:*</code>
        问题（LLM 不读目录，组件由模板带来），也不做是否需要界面的判断（LLM 已经选择写块）。
      </p>
      <p>
        要委托全部五项，在调用 LLM 前用你的模板调用
        <code>DecisionCascadeRouter</code>（例如
        <code>templates=BASIC_CATALOG_PRESET.templates</code>）：对路由到
        <code>CascadeTier.TEXT_ONLY</code> 的轮次不要带 <code>DecisionFormat</code> 提示词；在
        <code>CascadeTier.TEMPLATE</code> 上使用 <code>DecisionFormat</code>；在
        <code>CascadeTier.PRUNED_CATALOG</code> 与 <code>CascadeTier.FULL_CATALOG</code> 上把
        <code>RouteDecision.catalogs</code> 交给 LLM 配合 Express 使用。
      </p>

      <h2 id="fallback">当决策模型不确定时</h2>
      <p>
        每一轮只走一条路径：决策模型置信度不足时，可以回退到标准
        <a routerLink="/docs/inference">Express / Direct JSON 推理格式</a>，由 LLM
        自由拼装组件树，保证长尾场景依然可用。
      </p>

      <h2 id="samples">官方示例</h2>
      <p>
        <a href="https://github.com/a2ui-project/labs" target="_blank" rel="noopener">A2UI Labs</a>
        仓库里的两个示例端到端演示了这些策略。它们无需 API Key 即可在带标注的关键词替身
        <code>RuleStandIn</code> 上启动，设置
        <code>DECISION_BACKEND</code> 后切换到真实决策模型；<code>DECISION_BACKEND=gemini</code>
        时用 <code>GEMINI_DECISION_MODEL=gemini-decision-2</code> 运行。演示录像基于
        <code>gemini-decision-2</code> 录制。
      </p>
      <ul>
        <li>
          <strong>Typeahead</strong>：用户输入时实时拼出会议卡片，在需要 Express 回退前不调用
          LLM；组合了
          <code>DecisionCascadeRouter</code
          >、<code>ToolPointerBinder</code>、<code>GatedTemplateEvaluator</code>、决策谓词与 Express
          回退。
        </li>
        <li>
          <strong>Card Dealer</strong>：为只回纯文本的对话 Agent 附加卡片（Direct Prose 模式与 Live
          Chat 模式）。
        </li>
      </ul>
      <p>
        逐步操作与每个决策的讲解见<a routerLink="/docs/decision-models-quickstart"
          >决策模型快速开始</a
        >。
      </p>

      <h2 id="latency">延迟与评测</h2>
      <p>Typeahead 示例报告了单批决策（中位数 6 个问题、每个模型 30 批）的延迟：</p>
      <table>
        <thead>
          <tr>
            <th scope="col">决策模型</th>
            <th scope="col">中位数</th>
            <th scope="col">95 分位</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Jev（<code>jev-1.14.0</code>）</td>
            <td>117 ms</td>
            <td>211 ms</td>
          </tr>
          <tr>
            <td><code>gemini-decision-2</code></td>
            <td>289 ms</td>
            <td>461 ms</td>
          </tr>
        </tbody>
      </table>
      <p>
        简单负载下 Jev 更快；更大的目录以及包含媒体（图片、音频、视频、PDF）的请求更适合
        <code>gemini-decision-2</code>，它每次请求最多接受 262k token（Jev 为
        64k）。以上是示例基准脚本的 单批数据，不是端到端轮次耗时，且随地区与网络波动。复现 Gemini
        一行可运行示例的 <code>scripts/benchmark.py</code>，并设置
        <code>DECISION_BACKEND=gemini</code> 与
        <code>GEMINI_DECISION_MODEL=gemini-decision-2</code>。A2UI 评测框架也提供
        <code>decision</code> 策略，在项目数据集上把 <code>DecisionFormat</code> 与 Express
        并列对比。
      </p>

      <h2 id="related">相关页面</h2>
      <ul>
        <li><a routerLink="/docs/decision-models-quickstart">决策模型快速开始</a></li>
        <li><a routerLink="/docs/macros">使用宏</a></li>
        <li><a routerLink="/docs/extensions">Agent SDK 扩展</a></li>
        <li><a routerLink="/docs/extending-agent-sdk">扩展 Agent SDK</a></li>
        <li><a routerLink="/docs/inference">推理格式</a></li>
        <li><a routerLink="/docs/roadmap">路线图</a></li>
      </ul>
      <p>
        完整指南与评测数据见官方文档
        <a href="https://a2ui.org/guides/decision-models/" target="_blank" rel="noopener"
          >a2ui.org/guides/decision-models</a
        >。
      </p>
    </div>
  `,
})
export class DecisionModelsPage {
  protected readonly installCode = `pip install a2ui-agent-experimental`;

  protected readonly formatCode = `from a2ui.core.basic_catalog import BasicCatalog
from a2ui.experimental.decision.format import DecisionFormat
from a2ui.experimental.decision.presets import BASIC_CATALOG_PRESET

# 将 DecisionFormat 作为推理格式挂载到 Agent SDK
fmt = DecisionFormat(
    [BasicCatalog("v1.0")],
    my_decision_model,
    presets=[BASIC_CATALOG_PRESET],
)
system_prompt = fmt.prompt_generator.generate()  # 附加进 LLM 系统指令
parts = await fmt.create_parser().parse_response_async(llm_reply)`;
}
