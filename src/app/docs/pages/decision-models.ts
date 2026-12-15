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
          可能在后续版本调整。
        </p>
      </blockquote>

      <h2 id="decisions">可以委托哪些决策？</h2>
      <p>
        相比让通用大语言模型逐 token 生成整棵组件树，决策模型（如 Google 的
        <code>gemini-decision-1</code> 或 TypeSafe 的
        <a href="https://docs.typesafe.ai/" target="_blank" rel="noopener">Jev</a
        >）针对预定义布局回答强类型问题，
        可将布局决策速度提升多达数十倍。你可以按需委托其中一项或全部：
      </p>
      <ul>
        <li>
          <strong>轮次路由（<code>DecisionCascadeRouter</code>）</strong
          >：判断当前轮次需要纯文本回复、复用卡片还是完整动态 UI。
        </li>
        <li>
          <strong>布局复用（<code>DecisionFormat</code>）</strong
          >：作为推理格式，让决策模型从预设模板中选择布局，LLM 只填充内容数据。
        </li>
        <li>
          <strong>纯文本升级（<code>ProseSurfaceUpgrader</code>）</strong>：为已有纯文本 Agent
          自动识别可卡片化的片段并升级为 A2UI surface。
        </li>
        <li>
          <strong>表单校验谓词（Decision Predicate）</strong
          >：用决策模型对复杂表单输入做语义级校验。
        </li>
      </ul>

      <h2 id="install">安装包</h2>
      <app-code lang="bash" [code]="installCode" />

      <h2 id="connect">连接决策模型</h2>
      <p>
        <code>a2ui-agent-experimental</code> 通过统一的决策适配层对接不同后端（如
        <code>gemini-decision-1</code> 与 Jev），业务代码无需绑定单一供应商：
      </p>
      <app-code lang="python" [code]="formatCode" />

      <h2 id="fallback">当决策模型不确定时</h2>
      <p>
        <code>DecisionFormat</code> 内置置信度阈值与回退机制：当决策模型对布局选择置信度不足时，
        可自动回退到标准 <a routerLink="/docs/inference">Express / Direct JSON 推理格式</a>，由 LLM
        自由拼装组件树， 保证长尾场景依然可用。
      </p>

      <h2 id="samples">官方示例</h2>
      <ul>
        <li><strong>Typeahead</strong>：随用户输入实时构建与更新界面。</li>
        <li><strong>Card Dealer</strong>：为纯文本对话 Agent 渐进式附加 A2UI 卡片。</li>
        <li><strong>Decision Playground</strong>：交互式对比不同决策策略的延迟与输出质量。</li>
      </ul>

      <h2 id="related">相关页面</h2>
      <ul>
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

  protected readonly formatCode = `from a2ui.experimental.decision.format import DecisionFormat

# 将 DecisionFormat 作为推理格式挂载到 Agent SDK
decision_format = DecisionFormat(
    backend=my_decision_backend,
    presets=my_catalog_presets,
)`;
}
