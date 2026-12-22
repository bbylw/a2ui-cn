import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CodeBlock } from '../shared/code-block';
import { RevealDirective } from '../shared/reveal.directive';

interface MessageTab {
  key: string;
  title: string;
  direction: string;
  description: string;
  code: string;
}

@Component({
  selector: 'app-protocol-peek',
  imports: [CodeBlock, RouterLink, RevealDirective],
  template: `
    <section class="relative overflow-hidden bg-ink-950 py-20 text-white lg:py-28" id="protocol">
      <div class="dot-grid-dark absolute inset-0" aria-hidden="true"></div>
      <div
        class="pointer-events-none absolute -top-24 right-1/4 h-72 w-96 rounded-full bg-ember/12 blur-[100px]"
        aria-hidden="true"
      ></div>
      <div
        class="pointer-events-none absolute bottom-[-8rem] left-[-6rem] h-72 w-72 rounded-full bg-cobalt/15 blur-[100px]"
        aria-hidden="true"
      ></div>

      <div class="relative mx-auto max-w-7xl px-4 sm:px-6">
        <div class="max-w-2xl" appReveal>
          <p
            class="inline-flex items-center gap-2.5 font-mono text-[11px] font-semibold tracking-[0.2em] text-ember-glow uppercase"
          >
            <span class="inline-block h-px w-6 bg-ember" aria-hidden="true"></span>
            04 / 消息契约
          </p>
          <h2
            class="mt-4 text-balance font-display text-3xl font-bold tracking-tight sm:text-4xl lg:text-[2.75rem]"
          >
            协议<span class="text-gradient-ember">一瞥</span>
          </h2>
          <p class="mt-4 text-pretty text-base leading-relaxed text-white/55">
            每条消息都是一个带
            <code
              class="rounded-md border border-white/10 bg-white/5 px-1.5 py-0.5 font-mono text-xs text-cobalt-glow"
              >version</code
            >
            字段和单一消息键的 JSON 对象。四种核心消息管理界面的整个生命周期，v1.0
            新增双向函数调用。
          </p>
        </div>

        <div class="mt-10 grid gap-6 lg:grid-cols-[17rem_1fr]" appReveal="120">
          <div
            class="lp-hscroll flex gap-2 overflow-x-auto lg:flex-col"
            role="tablist"
            aria-label="消息类型"
            (keydown)="onTabKeydown($event)"
          >
            @for (tab of tabs; track tab.key; let i = $index) {
              <button
                type="button"
                role="tab"
                [id]="'protocol-tab-' + tab.key"
                [attr.aria-selected]="active() === tab.key"
                [attr.tabindex]="active() === tab.key ? 0 : -1"
                (click)="selectTab(tab.key, $event)"
                class="pressable relative shrink-0 rounded-2xl border px-4 py-3.5 text-left transition-all duration-300 lg:shrink"
                [class]="
                  active() === tab.key
                    ? 'border-ember/40 bg-ember/[0.08] shadow-[inset_0_0_0_1px_rgb(233_79_43/0.12)]'
                    : 'border-white/8 bg-white/[0.02] hover:border-white/20 hover:bg-white/[0.05]'
                "
              >
                <span
                  class="absolute inset-y-3 left-0 w-0.5 rounded-full bg-ember transition-opacity duration-300"
                  [class.opacity-100]="active() === tab.key"
                  [class.opacity-0]="active() !== tab.key"
                  aria-hidden="true"
                ></span>
                <span class="flex items-center justify-between gap-3">
                  <span
                    class="font-mono text-sm font-semibold"
                    [class.text-white]="active() === tab.key"
                    [class.text-white/60]="active() !== tab.key"
                    >{{ tab.title }}</span
                  >
                  <span class="font-mono text-[10px] tabular-nums text-white/25">0{{ i + 1 }}</span>
                </span>
                <span
                  class="mt-1.5 inline-flex items-center gap-1.5 font-mono text-[11px]"
                  [class.text-saffron]="tab.direction.startsWith('renderer')"
                  [class.text-cobalt-glow]="!tab.direction.startsWith('renderer')"
                >
                  <span
                    class="inline-block size-1.5 rounded-full"
                    [class.bg-saffron]="tab.direction.startsWith('renderer')"
                    [class.bg-cobalt-bright]="!tab.direction.startsWith('renderer')"
                    aria-hidden="true"
                  ></span>
                  {{ tab.direction }}
                </span>
              </button>
            }
          </div>

          <div
            class="min-w-0 rounded-[1.75rem] border border-white/10 bg-white/[0.03] p-5 backdrop-blur sm:p-6"
          >
            @for (tab of [activeTab()]; track tab.key) {
              <div
                role="tabpanel"
                [attr.aria-labelledby]="'protocol-tab-' + tab.key"
                class="animate-rise"
              >
                <p class="mb-4 min-h-12 text-pretty text-sm leading-relaxed text-white/55">
                  {{ tab.description }}
                </p>
                <app-code [code]="tab.code" lang="json" [label]="tab.title + ' · v1.0'" />
              </div>
            }
          </div>
        </div>

        <p class="mt-8" appReveal="200">
          <a
            routerLink="/docs/messages"
            class="group inline-flex items-center gap-1.5 text-sm font-semibold text-white transition-colors duration-300 hover:text-ember-glow"
          >
            <span>查看完整消息参考（含双向函数调用）</span>
            <svg
              viewBox="0 0 16 16"
              class="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5"
              fill="none"
              stroke="currentColor"
              stroke-width="1.8"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path d="M3 8h9M8.5 4.5 12 8l-3.5 3.5" />
            </svg>
          </a>
        </p>
      </div>
    </section>
  `,
})
export class ProtocolPeek {
  protected readonly active = signal('createSurface');
  protected readonly tabs: MessageTab[] = [
    {
      key: 'createSurface',
      title: 'createSurface',
      direction: 'agent → renderer',
      description:
        '开辟一块画布（surface）。v1.0 允许在创建时内联初始组件与数据模型，一条消息即可点亮界面。',
      code: `{
  "version": "1.0",
  "createSurface": {
    "surfaceId": "flight_search",
    "catalogId": "https://a2ui.org/specification/v1_0/catalogs/basic/catalog.json",
    "sendDataModel": false
  }
}`,
    },
    {
      key: 'updateComponents',
      title: 'updateComponents',
      direction: 'agent → renderer',
      description:
        '以扁平邻接表增改组件：每个组件有唯一 id，child / children 引用其他 id，必须存在 id 为 root 的组件。',
      code: `{
  "version": "1.0",
  "updateComponents": {
    "surfaceId": "flight_search",
    "components": [
      {"id": "root", "component": "Column", "children": ["header", "btn"]},
      {"id": "header", "component": "Text", "text": "可选航班"},
      {"id": "btn_label", "component": "Text", "text": "选择 LH458 ($680)"},
      {
        "id": "btn",
        "component": "Button",
        "child": "btn_label",
        "variant": "primary",
        "action": {
          "event": {
            "name": "select_flight",
            "context": {"flightId": "LH458", "price": {"@path": "/flights/0/price"}}
          }
        }
      }
    ]
  }
}`,
    },
    {
      key: 'updateDataModel',
      title: 'updateDataModel',
      direction: 'agent → renderer',
      description:
        '用 RFC 6901 JSON Pointer 定点更新数据模型，所有绑定该路径的组件原地刷新，无需重发组件定义。',
      code: `{
  "version": "1.0",
  "updateDataModel": {
    "surfaceId": "flight_search",
    "path": "/selectedFlight",
    "value": {
      "flightId": "LH458",
      "status": "confirmed",
      "passengers": 2
    }
  }
}`,
    },
    {
      key: 'action',
      title: 'action',
      direction: 'renderer → agent',
      description:
        '用户触发交互时回传：上下文中的数据绑定先解析为当前值，再连同时间戳与来源组件一起发送。',
      code: `{
  "version": "1.0",
  "action": {
    "name": "select_flight",
    "surfaceId": "flight_search",
    "sourceComponentId": "btn",
    "timestamp": "2026-11-12T10:15:30.000Z",
    "userMessage": "已选择航班 LH458",
    "context": {"flightId": "LH458", "price": 680}
  }
}`,
    },
  ];

  protected activeTab(): MessageTab {
    return this.tabs.find((t) => t.key === this.active()) ?? this.tabs[0];
  }

  protected selectTab(key: string, event: Event): void {
    this.active.set(key);
    const btn = event.currentTarget as HTMLElement | null;
    btn?.scrollIntoView?.({ block: 'nearest', inline: 'nearest' });
  }

  protected onTabKeydown(event: KeyboardEvent): void {
    const forward = event.key === 'ArrowRight' || event.key === 'ArrowDown';
    const backward = event.key === 'ArrowLeft' || event.key === 'ArrowUp';
    if (!forward && !backward && event.key !== 'Home' && event.key !== 'End') return;
    event.preventDefault();
    const current = this.tabs.findIndex((t) => t.key === this.active());
    const next =
      event.key === 'Home'
        ? 0
        : event.key === 'End'
          ? this.tabs.length - 1
          : (current + (forward ? 1 : -1) + this.tabs.length) % this.tabs.length;
    this.active.set(this.tabs[next].key);
    const buttons = (event.currentTarget as HTMLElement).querySelectorAll<HTMLButtonElement>(
      '[role="tab"]',
    );
    buttons[next]?.focus();
    buttons[next]?.scrollIntoView?.({ block: 'nearest', inline: 'nearest' });
  }
}
