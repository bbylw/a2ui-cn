import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CodeBlock } from '../../shared/code-block';
import { DocsPageHeader } from '../../shared/docs-page-header';

@Component({
  selector: 'app-docs-spec-v1-mcp',
  imports: [DocsPageHeader, RouterLink, CodeBlock],
  template: `
    <app-docs-page-header eyebrow="规范 v1.0" heading="A2UI MCP 扩展规范 v1.0">
      定义如何通过 Model Context Protocol（MCP）传输 A2UI v1.0
      布局资源、工具结果、能力协商与渲染器交互。
    </app-docs-page-header>

    <div class="doc-prose">
      <h2 id="overview">概述</h2>
      <p>
        A2UI MCP 扩展规范（v1.0）规定了 MCP 服务器与具备 A2UI 渲染能力的 MCP
        客户端之间的标准线缆协议， 使工具调用既能返回结构化数据，也能关联可复用的声明式 A2UI
        布局模板，同时保持对普通 MCP 客户端的优雅降级。
      </p>

      <h2 id="identifiers">标识符、URI Scheme 与媒体类型</h2>
      <table>
        <thead>
          <tr>
            <th scope="col">项</th>
            <th scope="col">规范值</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>扩展标识符</td>
            <td><code>org.a2ui/ui</code></td>
          </tr>
          <tr>
            <td>布局资源 URI Scheme</td>
            <td><code>a2ui://</code></td>
          </tr>
          <tr>
            <td>媒体类型（Media Type）</td>
            <td><code>application/a2ui+json</code></td>
          </tr>
          <tr>
            <td>工具元数据键</td>
            <td><code>_meta["org.a2ui/ui"]</code></td>
          </tr>
        </tbody>
      </table>

      <h2 id="resources">A2UI 布局资源（<code>a2ui://</code>）</h2>
      <p>
        MCP 服务器通过 <code>resources/list</code> 与 <code>resources/templates/list</code> 暴露
        <code>a2ui://</code> 布局模板，客户端通过
        <code>resources/read</code> 拉取并缓存，也可通过资源订阅接收实时更新。
      </p>

      <h2 id="linkage">工具与资源关联（<code>_meta["org.a2ui/ui"]</code>）</h2>
      <p>
        工具定义可在 <code>_meta["org.a2ui/ui"]</code> 中声明关联的 <code>a2ui://</code> 布局 URI
        与可见性（<code>visibility</code>）。 规范同时定义了与旧版
        <code>_meta.ui</code> 的命名空间隔离与优先级规则。
      </p>

      <h2 id="tool-results">工具结果编码（<code>tools/call</code>）</h2>
      <ul>
        <li>
          <strong>内联 <code>EmbeddedResource</code></strong
          >：直接携带 <code>application/a2ui+json</code> 消息载荷。
        </li>
        <li>
          <strong>仅 UI 元数据信封</strong>：通过
          <code>_meta["org.a2ui/ui"].messages</code> 下发增量消息（如
          <code>updateDataModel</code>）。
        </li>
        <li>
          <strong>优雅降级</strong>：同时提供文本或 <code>structuredContent</code>，保证不支持 A2UI
          的客户端仍可正常阅读结果。
        </li>
        <li>
          <strong>LLM 上下文可见性</strong>：通过
          <code>annotations.audience</code> 控制消息是否进入模型上下文。
        </li>
      </ul>

      <h2 id="capabilities">能力协商与数据同步</h2>
      <p>
        客户端在 MCP 初始化阶段通过 <code>extensions["org.a2ui/ui"]</code> 声明支持的协议版本与目录
        ID（兼容现代 MCP <code>2026-07-28</code>+ 与旧版
        <code>2025-11-25</code> 能力结构）；渲染器侧的数据模型状态可通过
        <code>rendererDataModel</code> 同步给服务器。
      </p>
      <app-code lang="json" [code]="capCode" />

      <h2 id="interaction">渲染器到服务器交互</h2>
      <ul>
        <li>
          <strong>模式一：直接领域工具调用（<code>callMcpTool</code>）</strong>：surface
          内的动作直接调用 MCP 工具并把结果写回数据模型。
        </li>
        <li>
          <strong>模式二：保留的渲染器到 Agent 工具</strong>：由宿主编排多轮对话与环境上下文。
        </li>
      </ul>

      <h2 id="security">安全考量</h2>
      <p>
        所有
        <code>a2ui://</code>
        布局仅限声明式组件数据，不得包含可执行脚本；客户端必须校验目录白名单、隔离不同 surface
        的所有权与数据模型，并在跨信任边界调用工具时遵循宿主授权策略。
      </p>
      <p>
        相关指南：<a routerLink="/docs/mcp">MCP 总览</a> ·
        <a routerLink="/docs/mcp-layouts">提供 A2UI 布局</a> ·
        <a routerLink="/docs/spec-v1-a2a">A2A 扩展</a>。完整英文规范见
        <a
          href="https://github.com/a2ui-project/a2ui/blob/main/specification/v1_0/extensions/mcp/docs/a2ui_extension_specification.md"
          target="_blank"
          rel="noopener"
          >specification/v1_0/extensions/mcp/docs/a2ui_extension_specification.md</a
        >。
      </p>
    </div>
  `,
})
export class SpecV1McpPage {
  protected readonly capCode = `{
  "extensions": {
    "org.a2ui/ui": {
      "v1.0": {
        "supportedCatalogIds": [
          "https://a2ui.org/specification/v1_0/basic_catalog.json"
        ]
      }
    }
  }
}`;
}
