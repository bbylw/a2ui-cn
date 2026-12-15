import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DocsPageHeader } from '../../shared/docs-page-header';

@Component({
  selector: 'app-docs-extensions',
  imports: [DocsPageHeader, RouterLink],
  template: `
    <app-docs-page-header eyebrow="生态" heading="Agent SDK 扩展">
      通过公开扩展点增强 A2UI Agent SDK 能力的扩展包一览，以及如何提交你自己的扩展。
    </app-docs-page-header>

    <div class="doc-prose">
      <p>
        Agent SDK 扩展是通过 <a routerLink="/docs/sdks">Agent SDK</a> 公开扩展点增加能力的独立包，
        涵盖 <a routerLink="/docs/inference">推理格式</a>、目录转换器、目录提供者、宏与消息校验。
        任何人都可以构建并发布自己的扩展。
      </p>
      <p>
        扩展运行在 Agent 侧，产出标准 A2UI <a routerLink="/docs/messages">消息</a>，因此客户端应用与
        <a routerLink="/docs/renderers">渲染器</a> 无需任何改动即可直接使用。
      </p>

      <h2 id="extensions">已收录扩展</h2>
      <p>
        TypeScript、Python 与 Dart 的 Agent SDK
        均公开了推理格式、目录转换器、目录提供者与消息校验扩展点。
      </p>

      <h3>Python</h3>
      <table>
        <thead>
          <tr>
            <th scope="col">扩展包</th>
            <th scope="col">维护者</th>
            <th scope="col">状态</th>
            <th scope="col">说明</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <a
                href="https://pypi.org/project/a2ui-agent-experimental/"
                target="_blank"
                rel="noopener"
                ><code>a2ui-agent-experimental</code></a
              >
            </td>
            <td>A2UI 团队</td>
            <td>实验性（Experimental）</td>
            <td>
              提供基于决策模型构建界面的策略，包含 <code>DecisionFormat</code> 推理格式。详见
              <a routerLink="/docs/decision-models">决策模型指南</a>。
            </td>
          </tr>
        </tbody>
      </table>

      <h3>TypeScript / Dart</h3>
      <p>
        目前暂未收录 TypeScript 或 Dart 的独立扩展。如需开发，请参阅
        <a routerLink="/docs/extending-agent-sdk">扩展 Agent SDK</a>。
      </p>

      <blockquote>
        <p>
          <strong>关于实验性扩展：</strong>标记为 Experimental
          的扩展可能在任意版本中变更或移除，升级前请查阅其 CHANGELOG。
        </p>
      </blockquote>

      <h2 id="build">构建扩展</h2>
      <p>
        <a routerLink="/docs/extending-agent-sdk">扩展 Agent SDK</a>
        详细说明了各个扩展点以及如何打包独立扩展。
        <code>a2ui-agent-experimental</code> 是一个完整范例：其
        <code>a2ui.experimental.decision.format</code> 子包实现了 <code>InferenceFormat</code>（
        <code>DecisionFormat</code>）、<code>Parser</code>（<code>DecisionParser</code>）与
        <code>PromptGenerator</code>（<code>DecisionPromptGenerator</code>），其余策略则通过
        <code>RendererState</code> 与 <code>validate_payload</code> 校验输出。
      </p>

      <h2 id="list">提交你的扩展</h2>
      <p>
        向
        <a href="https://github.com/a2ui-project/a2ui" target="_blank" rel="noopener"
          ><code>a2ui-project/a2ui</code></a
        >
        提 PR，在对应语言标签页下添加一行即可。收录条件：
      </p>
      <ul>
        <li>仅依赖 Core SDK 与 Agent SDK 的公开入口。</li>
        <li>README 中明确标注支持的 A2UI 协议版本与 Agent SDK 版本。</li>
        <li>具有开源协议及明确维护者。</li>
        <li>
          仅发出标准 A2UI 消息，并通过 <code>RendererState.commit</code> 或
          <code>validate_payload</code>（TypeScript / Dart 为 <code>validatePayload</code>）校验。
        </li>
      </ul>
      <p>
        非 A2UI 团队维护的扩展由各自作者负责。社区渲染器、目录与工具请见
        <a routerLink="/docs/ecosystem">社区项目</a>。
      </p>
    </div>
  `,
})
export class ExtensionsPage {}
