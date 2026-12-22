import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CodeBlock } from '../../shared/code-block';
import { DocsPageHeader } from '../../shared/docs-page-header';

@Component({
  selector: 'app-docs-decision-models-quickstart',
  imports: [DocsPageHeader, RouterLink, CodeBlock],
  template: `
    <app-docs-page-header eyebrow="入门" heading="决策模型快速开始">
      运行 A2UI Labs 的两个决策模型示例：无需 API Key 即可体验 Card Dealer 与 Typeahead， 再切换到
      <code>gemini-decision-2</code> 观察真实决策模型如何塑造界面。
    </app-docs-page-header>

    <div class="doc-prose">
      <p>
        <a routerLink="/docs/decision-models">决策模型</a
        >一次调用就能回答许多小的强类型问题，并为每个答案附带概率：
        这条回复需要卡片吗？用哪张卡片？每个槽位填什么值？本快速开始运行两个示例，先在没有 API Key
        的情况下体验，再切到 <code>gemini-decision-2</code>：
      </p>
      <ul>
        <li>
          <strong>Card Dealer</strong>（默认，约两分钟）：为只回纯文本的对话 Agent
          加上卡片，无需修改它的提示词。
        </li>
        <li>
          <strong>Typeahead</strong
          >（完整导览）：在用户输入时实时构建会议卡片，并解释界面依赖的每一个决策。
        </li>
      </ul>
      <p>
        也可以把示例的提示词直接粘贴给编码智能体：它会运行安装命令，然后结合打开的示例解释决策模型如何塑造界面。
      </p>
      <blockquote>
        <p>
          <strong>关于示例：</strong>Card Dealer 与 Typeahead 位于 A2UI Labs 的
          <a
            href="https://github.com/a2ui-project/labs/tree/main/samples/card-dealer"
            target="_blank"
            rel="noopener"
            >samples/card-dealer</a
          >
          与
          <a
            href="https://github.com/a2ui-project/labs/tree/main/samples/typeahead"
            target="_blank"
            rel="noopener"
            >samples/typeahead</a
          >。它们使用 PyPI 上的实验性
          <a href="https://pypi.org/project/a2ui-agent-experimental/" target="_blank" rel="noopener"
            ><code>a2ui-agent-experimental</code></a
          >
          Python 包，不适用于生产环境。
        </p>
      </blockquote>

      <h2 id="card-dealer">快速开始：Card Dealer</h2>
      <p>
        需要 <strong>Python 3.11+</strong>、<a
          href="https://docs.astral.sh/uv/"
          target="_blank"
          rel="noopener"
          >uv</a
        >
        与 <strong>Node 22+</strong>。无需 API Key：没有 Key 时示例运行在
        <code>RuleStandIn</code> 上，它是带标注的关键词规则替身。
      </p>
      <ol>
        <li>
          获取代码并启动示例：
          <app-code lang="bash" [code]="cardDealerRun" />
          <code>corepack enable</code> 让客户端使用它锁定的 Yarn 版本。脚本会构建客户端并在 8010
          端口启动服务器，保持运行。
        </li>
        <li>
          打开 <code>http://127.0.0.1:8010</code>。没有 Key 时页面以
          <strong>Direct Prose</strong> 模式打开：文本框里是一条 Agent 回复，下方是订单卡片，右侧是
          <strong>Decision calls</strong>
          面板。
        </li>
        <li>
          阅读面板：回复之后，一批问题包含两个问题：
          <code>gate:has_structured_content</code>（回复里是否包含一条记录？）与
          <code>select:template</code>（用哪张卡片？）。两个答案都高于阈值，于是出现
          <code>order_details</code> 卡片。展开 <strong>Extracted fields</strong>：每个值都带有
          <code>source_span</code>，即它在回复中来自哪些词。
        </li>
        <li>
          修改回复，观察结果随输入实时更新：
          <ul>
            <li>
              <em>Order ORD-5521 for $64.00 shipped via Parcel Pro and should arrive Friday.</em>
              得到带有这些值的订单卡片。
            </li>
            <li>
              <em>Order ORD-5521 is on its way.</em> 保持纯文本，原因是
              <code>missing field '/status'</code>：卡片只能展示回复里说过的内容。
            </li>
            <li>
              点击 <strong>Linux advice</strong>：门控回答否，面板显示
              <code>Abstained</code>，回复保持纯文本。
            </li>
          </ul>
        </li>
      </ol>

      <h3 id="card-dealer-gemini">在 Gemini Decision 2 上运行 Card Dealer</h3>
      <p>
        停止服务器，然后用
        <a href="https://aistudio.google.com/apikey" target="_blank" rel="noopener"
          >Gemini API Key</a
        >
        并指定决策模型重新启动：
      </p>
      <app-code lang="bash" [code]="cardDealerGemini" />
      <p>
        页面会显示真实模型名而不是替身，面板显示真实延迟，<strong>Live Chat</strong>
        也会开启。页面会展示对话 Agent 的系统提示词——其中没有任何 UI 或 JSON 指令。试试
        <em>“Where is my order ORD-8492?”</em>，再试
        <em>“How should I debug high CPU on Linux?”</em>。
      </p>

      <h2 id="typeahead">完整导览：Typeahead</h2>
      <p>
        Card Dealer 委托了两个决策：是否显示卡片、显示哪一张。Typeahead
        则在用户输入时逐个委托布局决策，并在会议卡片旁展示它提出的每个问题：门控、模板、每个槽位、可选部分，
        以及对用户输入的校验；没有模板匹配时回退到 Express。
      </p>

      <h3 id="typeahead-run">运行 Typeahead</h3>
      <p>
        需要 <strong>Python 3.12+</strong>、<a
          href="https://docs.astral.sh/uv/"
          target="_blank"
          rel="noopener"
          >uv</a
        >
        与带 npm 的 <strong>Node 22+</strong>。无需 API Key：没有 Key 时同样运行在
        <code>RuleStandIn</code> 上。
      </p>
      <ol>
        <li>
          如果 Card Dealer 仍在 8010 端口运行，先停止它，然后获取代码并启动 Typeahead（如果上面已经
          clone 过 <code>labs</code>，跳过 <code>git clone</code>）：
          <app-code lang="bash" [code]="typeaheadRun" />
          脚本会安装服务端、构建客户端并在 8010 端口启动服务器。<code>--no-extract</code>
          用正则从输入中提取值；不带参数的
          <code>./run.sh</code> 会改用一个小型本地模型，并在首次运行时下载 PyTorch 与模型检查点。
        </li>
        <li>
          打开 <code>http://127.0.0.1:8010</code>。请求框在顶部，卡片出现在左侧，右侧的
          <strong>Decision calls</strong> 面板列出每个问题、答案与概率。
        </li>
      </ol>
      <p>
        依次在请求框中输入下面的内容。<strong>Play example</strong>
        会替你输入会议句子和两个议程；最后两个输入（行李费与晚餐账单）需要手动输入。
      </p>

      <h3 id="gate">门控：这一轮需要界面吗？</h3>
      <p>
        输入 <code>Sched</code>。面板显示一批 21 个问题，<code>gate:needs_ui</code> 回答否，
        <code>route:template</code> 回答 <code>none</code>，页面提示纯文本就够了。接着输入
        <code>Schedule a meeting</code>：门控回答是，<code>route:template</code> 选中
        <code>meeting</code> 模板，出现一张空的会议卡片。
      </p>
      <p>
        这批问题来自 <code>DecisionCascadeRouter</code>，它在
        <code>server/pipeline.py</code> 中用示例模板与
        <code>CascadeConfig</code> 中的阈值创建。它在调用任何 LLM
        之前完成前两个决策：是否显示界面、用哪些组件。详见<a routerLink="/docs/decision-models"
          >使用决策模型</a
        >。
      </p>

      <h3 id="binding">绑定：每个值放到哪里？</h3>
      <p>
        补全句子：<code>Schedule a meeting with Priya Tuesday at 3pm for 30 min on video</code>。
        卡片随输入实时填充，面板显示 <strong>router skipped</strong> 与 6
        个问题：模板锁定后，后续击键直接进入槽位绑定。 每个 <strong>Binding</strong> 行（例如
        <code>bind:…:MeetingCard:who</code> 回答 <code>Priya</code>）都是决策模型为一个槽位选择值。
      </p>
      <p>
        绑定器是同样位于 <code>server/pipeline.py</code> 的
        <code>ToolPointerBinder</code>。卡片是定义在 <code>server/surfaces.py</code> 中的服务端
        <code>@macro</code> <code>MeetingCard</code>，绑定器负责填充它的参数； LLM
        既不写卡片也不写值。
      </p>

      <h3 id="gated">门控部分：哪些可选区块显示？</h3>
      <p>
        观察卡片上的 <strong>Video</strong> 行与面板中的 <strong>Gated part</strong> 行。
        <code>gate:video_row</code> 回答是，因为你输入了 <em>on video</em>；而在你输入
        <code>Schedule a meeting</code> 时，同一个问题回答否，该行被隐藏。
      </p>
      <p>
        评估器是 <code>GatedTemplateEvaluator</code>。模板是
        <code>server/surfaces.py</code> 中构建的 <code>GatedTemplateSpec</code>，它把 Video
        行标记为可选，由一个问题决定是否显示。其余布局由模板固定，不会偏离你的设计。
      </p>

      <h3 id="predicate">对用户输入的校验</h3>
      <p>
        在卡片的 <strong>Agenda</strong> 字段输入 <code>Team offsite ideas</code>。字段提示 Priya
        本周只接受发布会相关主题，<strong>Send invite</strong> 保持禁用，面板显示
        <code>predicate:agenda_on_topic</code> 回答否。改输入
        <code>Launch checklist review</code>：校验通过，<strong>Send invite</strong> 启用。
      </p>
      <p>
        字段校验调用服务端函数，由
        <code>build_predicate_agent_functions</code> 构建。关于议程的问题只存在于
        <code>server/surfaces.py</code>。浏览器发送文本并拿回是/否，用户看不到也改不了规则。详见<a
          routerLink="/docs/decision-models"
          >使用决策模型</a
        >。
      </p>

      <h3 id="fallback">不需要界面，或没有模板匹配时</h3>
      <p>
        输入
        <code>What is the baggage fee?</code
        >。门控回答否，卡片被移除：这类问题需要的是一句话，而不是界面。
      </p>
      <p>
        接着输入 <code>Split the dinner bill with Sam</code>。门控回答是，但没有模板匹配。
        <code>prune:*</code> 问题在基础目录的 18 个组件中保留 8 个。有 Gemini API Key 时，短暂停顿后
        LLM 会用这 8 个组件以 <a routerLink="/docs/inference">A2UI Express</a>
        写出这个界面；没有 Key 时页面提示回退需要 Key。
      </p>

      <h3 id="thresholds">概率与阈值</h3>
      <p>
        面板中的每个答案都有概率，<strong>threshold 0.70</strong>
        标签显示必须越过的门槛。低于门槛时示例走安全路径： 不显示卡片、隐藏某行或回退到
        Express。设置 <code>DECISION_THRESHOLD</code>
        可以修改阈值。页头统计 LLM 调用次数：模板匹配时保持为 0。
      </p>

      <h3 id="typeahead-gemini">在 Gemini Decision 2 上运行 Typeahead</h3>
      <p>停止服务器，然后用 Gemini API Key 并指定决策模型重新启动：</p>
      <app-code lang="bash" [code]="typeaheadGemini" />
      <p>
        页面会显示真实模型名而不是替身，面板显示概率与每批的延迟。重新输入这些内容，或点击
        <strong>Play example</strong> 输入会议句子与议程，观察卡片跟上输入节奏。
        <code>Split the dinner bill with Sam</code> 现在会通过 Express 回退得到界面。
      </p>

      <h2 id="next">下一步</h2>
      <ul>
        <li>
          <a routerLink="/docs/decision-models">使用决策模型</a>：逐一介绍每种策略，以及接入自己
          Agent 的配置代码。
        </li>
        <li>
          <a routerLink="/docs/decision-models">使用决策模型 · 官方示例</a
          >：逐步说明每段演示录像展示了什么。
        </li>
      </ul>
    </div>
  `,
})
export class DecisionModelsQuickstartPage {
  protected readonly cardDealerRun = `corepack enable
git clone https://github.com/a2ui-project/labs
cd labs/samples/card-dealer
./run.sh`;

  protected readonly cardDealerGemini = `export GEMINI_API_KEY=...
DECISION_BACKEND=gemini GEMINI_DECISION_MODEL=gemini-decision-2 ./run.sh`;

  protected readonly typeaheadRun = `git clone https://github.com/a2ui-project/labs
cd labs/samples/typeahead
./run.sh --no-extract`;

  protected readonly typeaheadGemini = `export GEMINI_API_KEY=...
DECISION_BACKEND=gemini GEMINI_DECISION_MODEL=gemini-decision-2 ./run.sh --no-extract`;
}
