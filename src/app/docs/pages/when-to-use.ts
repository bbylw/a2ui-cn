import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DocsPageHeader } from '../../shared/docs-page-header';

@Component({
  selector: 'app-docs-when-to-use',
  imports: [DocsPageHeader, RouterLink],
  template: `
    <app-docs-page-header eyebrow="入门" heading="何时使用 A2UI">
      A2UI 与 MCP Apps、Vercel AI SDK 及 json-render 的对比，以及各自最适合的场景。
    </app-docs-page-header>

    <div class="doc-prose">
      <p>
        A2UI 是一套面向 Agent 驱动界面的开放协议：Agent 发送布局数据，应用使用自身在 Web、Flutter、
        SwiftUI 与 Jetpack Compose 上的原生组件将其渲染出来。
      </p>

      <h2 id="when">什么时候应该选择 A2UI？</h2>
      <ul>
        <li>应用需要根据不同用户旅程动态调整界面，由理解用户与业务的 Agent 驱动。</li>
        <li>界面必须严格遵循你的设计系统、无障碍规范与主题风格，而不是看起来像嵌入的外部网页。</li>
        <li>同一个 Agent 需要同时面向多端输出：Web、移动端、桌面端、TV 或可穿戴设备。</li>
        <li>界面来自远程、第三方或不可信的 Agent / MCP 服务器，不能向你的应用下发可执行代码。</li>
      </ul>
      <p>
        A2UI 既可以用基础组件动态拼装界面，也可以基于预定义模板构建。取舍在于：你不能把任意 HTML 或
        JavaScript 直接塞进应用里。
      </p>

      <h2 id="compare">与其他方案对比</h2>
      <table>
        <thead>
          <tr>
            <th scope="col">维度</th>
            <th scope="col">A2UI</th>
            <th scope="col">MCP Apps</th>
            <th scope="col">Vercel AI SDK（生成式 UI）</th>
            <th scope="col">json-render</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Agent 发送什么</td>
            <td>布局数据：来自目录的组件 + 数据</td>
            <td>预构建 HTML 应用的链接（<code>ui://</code>）</td>
            <td>工具调用，由你的代码渲染结果</td>
            <td>基于目录组件构建的 JSON 规范</td>
          </tr>
          <tr>
            <td>由谁渲染</td>
            <td>你的应用，使用原生组件</td>
            <td>宿主，在沙箱化 iframe 或 webview 中</td>
            <td>你的 React（或 Vue / Svelte / Angular）代码</td>
            <td>json-render 渲染器</td>
          </tr>
          <tr>
            <td>支持平台</td>
            <td>React、Angular、Lit、Flutter、SwiftUI、Jetpack Compose</td>
            <td>MCP Apps 宿主中的 Web（iframe / webview）</td>
            <td>JavaScript Web 框架</td>
            <td>React、Vue、Svelte、Solid、React Native，以及 PDF、邮件与视频</td>
          </tr>
          <tr>
            <td>执行第三方代码</td>
            <td>否</td>
            <td>是（沙箱内）</td>
            <td>否（运行你自己的代码）</td>
            <td>否</td>
          </tr>
          <tr>
            <td>匹配你的设计系统</td>
            <td>完全匹配（通过你的目录）</td>
            <td>否，外观由服务器决定</td>
            <td>是（在你自己的组件里实现）</td>
            <td>是（通过目录或 shadcn 等预设目录）</td>
          </tr>
          <tr>
            <td>开放协议</td>
            <td>是（Apache-2.0，版本化规范）</td>
            <td>是（MCP 扩展）</td>
            <td>工具库，非传输协议</td>
            <td>工具库，非传输协议</td>
          </tr>
        </tbody>
      </table>

      <h2 id="vs-mcp-apps">与 MCP Apps 有什么区别？</h2>
      <p>
        MCP Apps 本质上是在 iframe 或 webview 中嵌入任意第三方 Web 应用。你会承担 Web
        运行的开销（更高延迟、更大内存占用、更大的网络负载、移动端原生保真度较低），换来的是整个 Web
        生态的能力。Agent 位于 MCP App 之外的宿主应用中。
      </p>
      <p>
        使用 A2UI 时，Agent
        或宿主应用在你设定的护栏内原生构建界面：延迟、内存和载荷都很小，且完全贴合你的设计系统。
      </p>
      <p>
        两者可以配合使用，详见 <a routerLink="/docs/mcp">MCP 集成总览</a>：你可以在 A2UI surface
        中嵌入 MCP Apps，在 MCP Apps 宿主中渲染 A2UI，或从 MCP 服务器直接提供 A2UI 布局。
      </p>

      <h2 id="vs-vercel-ai-sdk">与 Vercel AI SDK 有什么区别？</h2>
      <p>
        Vercel AI SDK 是用于模型调用、流式输出和工具调用的 TypeScript 工具包，其生成式 UI 在
        JavaScript Web 框架中把工具结果渲染为你自己的组件。A2UI 则是 UI 协议：同一份 Agent
        输出可以跨信任边界，在 Web 和移动端原生渲染。
      </p>
      <p>
        两者并不互斥——你可以用 AI SDK 调用模型，用 A2UI 描述界面。详见
        <a routerLink="/docs/agent-sdk">Agent 集成</a>。
      </p>

      <h2 id="vs-json-render">与 json-render 有什么区别？</h2>
      <p>
        json-render（Vercel Labs）与 A2UI 最为接近：模型产出基于自定义目录的 JSON 规范，由
        json-render 流式渲染到 React、React Native、PDF 或邮件等 JavaScript 渲染器。区别在于：A2UI
        是开放且版本化的协议，支持增量更新（<code>updateComponents</code>、<code>updateDataModel</code>）
        以及 Flutter、SwiftUI、Jetpack Compose 等多端原生渲染器，并专为跨信任边界的远程与多 Agent
        架构设计。
      </p>

      <h2 id="start">可以先上手再决定吗？</h2>
      <p>
        可以。直接从 <a routerLink="/docs/quickstart">快速开始</a> 入手。编码 Agent 可以通过
        <code>npx skills add a2ui-project/a2ui</code> 加载官方 Skill，或阅读
        <a href="https://a2ui.org/llms.txt" target="_blank" rel="noopener">llms.txt</a>。
      </p>
    </div>
  `,
})
export class WhenToUsePage {}
