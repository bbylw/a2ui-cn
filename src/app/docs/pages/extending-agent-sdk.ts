import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CodeBlock } from '../../shared/code-block';
import { DocsPageHeader } from '../../shared/docs-page-header';

@Component({
  selector: 'app-docs-extending-agent-sdk',
  imports: [DocsPageHeader, RouterLink, CodeBlock],
  template: `
    <app-docs-page-header eyebrow="指南" heading="扩展 Agent SDK">
      通过自定义推理格式、目录转换器、目录提供者、宏、校验与状态提交，或独立扩展包来扩展 A2UI Agent
      SDK。
    </app-docs-page-header>

    <div class="doc-prose">
      <h2 id="extension-points">扩展点一览</h2>
      <table>
        <thead>
          <tr>
            <th scope="col">扩展点</th>
            <th scope="col">用途</th>
            <th scope="col">支持语言</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>推理格式（<code>InferenceFormat</code>）</td>
            <td>控制模型输出格式，并将其解析/编译为标准 A2UI 消息</td>
            <td>Python / TypeScript / Dart</td>
          </tr>
          <tr>
            <td>目录转换器（<code>CatalogTransformer</code>）</td>
            <td>在生成提示词前裁剪、合并或改写目录 Schema</td>
            <td>Python / TypeScript / Dart</td>
          </tr>
          <tr>
            <td>目录提供者（<code>CatalogProvider</code>）</td>
            <td>从本地文件、远程服务或动态数据源加载目录定义</td>
            <td>Python / TypeScript / Dart</td>
          </tr>
          <tr>
            <td>宏（Macros）</td>
            <td>把高层模板展开为底层目录组件树</td>
            <td>Python / TypeScript / Dart</td>
          </tr>
          <tr>
            <td>校验与状态提交（<code>RendererState</code>）</td>
            <td>针对实时 surface 状态校验并提交消息，把错误反馈给模型</td>
            <td>Python / TypeScript / Dart</td>
          </tr>
          <tr>
            <td>目录 Schema 检查器（<code>CatalogSchemaInspector</code>）</td>
            <td>运行时按类型/属性检视目录组件与函数定义</td>
            <td>Python / TypeScript / Dart</td>
          </tr>
        </tbody>
      </table>

      <h2 id="entry-point">从单一 SDK 入口导入</h2>
      <p>
        扩展包只应依赖 Core SDK 与 Agent SDK 的公开入口（Python 使用
        <code>a2ui.agent</code>，TypeScript 使用 <code>@a2ui/agent</code>，Dart 使用
        <code>package:a2ui_agent/a2ui_agent.dart</code>），避免耦合内部模块路径。
      </p>

      <h2 id="custom-format">实现自定义推理格式</h2>
      <p>
        一个完整的自定义 <a routerLink="/docs/inference">推理格式</a> 由三部分组成：
        <code>InferenceFormat</code
        >（注册与装配）、<code>PromptGenerator</code>（向模型描述输出语法）与
        <code>Parser</code>（将模型输出流式或整段编译为标准 A2UI 消息）。
      </p>
      <app-code lang="python" [code]="formatCode" />

      <h2 id="validate-commit">在自定义循环中校验并提交消息</h2>
      <p>
        使用 <code>RendererState.commit()</code> 可以在发送给客户端前基于当前 surface 状态校验消息，
        也可以用 <code>validate_payload</code>（TS/Dart 为
        <code>validatePayload</code>）做无状态校验而不修改状态：
      </p>
      <app-code lang="python" [code]="validateCode" />

      <h2 id="inspect">动态检视目录 Schema</h2>
      <p>
        <code>CatalogSchemaInspector</code> 提供跨 SDK
        统一的只读视图，用于在自定义提示词生成器或决策策略中查询可用组件、属性约束与客户端函数签名，无需手写
        JSON Schema 遍历。
      </p>

      <h2 id="package">打包与发布独立扩展</h2>
      <p>
        独立扩展只需声明对 <code>a2ui-agent-sdk</code>（或 <code>@a2ui/agent</code> /
        <code>a2ui_agent</code>）的依赖， 在 README 中标明兼容的协议版本与 SDK 版本，并确保只发出经
        <code>RendererState.commit</code> 或 <code>validate_payload</code> 校验的标准 A2UI
        消息。准备好后可在 <a routerLink="/docs/extensions">Agent SDK 扩展</a> 页面提交收录。
      </p>
      <p>
        完整多语言代码示例见官方文档
        <a href="https://a2ui.org/guides/extending-the-agent-sdk/" target="_blank" rel="noopener"
          >a2ui.org/guides/extending-the-agent-sdk</a
        >。
      </p>
    </div>
  `,
})
export class ExtendingAgentSdkPage {
  protected readonly formatCode = `from a2ui.agent import InferenceFormat, Parser, PromptGenerator

class MyCustomFormat(InferenceFormat):
    name = "my-custom-format"

    def create_prompt_generator(self, catalog, **kwargs) -> PromptGenerator:
        return MyPromptGenerator(catalog)

    def create_parser(self, catalog, **kwargs) -> Parser:
        return MyParser(catalog)`;

  protected readonly validateCode = `from a2ui.agent import RendererState, validate_payload

# 1. 有状态校验并提交（跟踪 surface 生命周期）
result = state.commit(messages)
if not result.ok:
    # 将 result.errors 反馈给模型重试
    ...

# 2. 无状态校验（不修改 RendererState）
errors = validate_payload(messages, catalog=catalog)`;
}
