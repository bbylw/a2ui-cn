import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { RevealDirective } from '../shared/reveal.directive';

@Component({
  selector: 'app-ecosystem',
  imports: [RouterLink, RevealDirective],
  template: `
    <section class="relative overflow-hidden bg-mist py-20 lg:py-28" id="ecosystem">
      <div class="dot-grid absolute inset-0 opacity-70" aria-hidden="true"></div>

      <div class="relative mx-auto max-w-7xl px-4 sm:px-6">
        <div class="max-w-2xl" appReveal>
          <p
            class="inline-flex items-center gap-2.5 font-mono text-[11px] font-semibold tracking-[0.2em] text-ember-deep uppercase"
          >
            <span class="inline-block h-px w-6 bg-ember" aria-hidden="true"></span>
            05 / 开源矩阵
          </p>
          <h2
            class="mt-4 text-balance font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl lg:text-[2.75rem]"
          >
            生态与<span class="text-gradient-ink">采用</span>
          </h2>
          <p class="mt-4 text-pretty text-base leading-relaxed text-ink-soft">
            渲染器、Agent SDK 与传输扩展全部开源。Google 发起，社区共建， 已有团队在生产环境中使用
            A2UI 构建跨端智能体体验。
          </p>
        </div>

        <div class="mt-10 grid gap-5 lg:grid-cols-[1.25fr_1fr]">
          <div
            class="overflow-hidden rounded-[1.75rem] border border-line-warm bg-white shadow-card"
            appReveal
          >
            <div
              class="flex items-center justify-between gap-3 border-b border-line-warm bg-canvas/60 px-5 py-4"
            >
              <h3 class="font-display text-base font-bold text-ink">官方包</h3>
              <span
                class="rounded-full border border-line-warm bg-white px-2.5 py-0.5 font-mono text-[10px] font-semibold text-ink-mute"
                >{{ packageCount }} 个包</span
              >
            </div>
            <table class="w-full text-sm">
              <caption class="sr-only">
                A2UI 官方包一览
              </caption>
              <thead>
                <tr class="border-b border-line-warm bg-canvas/40 text-left">
                  <th
                    class="px-5 py-3 font-mono text-[10px] font-bold tracking-[0.14em] text-ink-mute uppercase"
                  >
                    语言
                  </th>
                  <th
                    class="px-5 py-3 font-mono text-[10px] font-bold tracking-[0.14em] text-ink-mute uppercase"
                  >
                    包
                  </th>
                  <th
                    class="hidden px-5 py-3 font-mono text-[10px] font-bold tracking-[0.14em] text-ink-mute uppercase sm:table-cell"
                  >
                    用途
                  </th>
                </tr>
              </thead>
              <tbody>
                @for (group of packages; track group.lang) {
                  @for (pkg of group.items; track pkg.name; let first = $first) {
                    <tr
                      class="border-b border-line-warm/70 transition-colors duration-300 last:border-0 hover:bg-cobalt-tint/30"
                    >
                      @if (first) {
                        <td
                          [attr.rowspan]="group.items.length"
                          class="px-5 py-3 align-top font-semibold text-ink"
                        >
                          <span class="inline-flex items-center gap-2">
                            <span
                              class="inline-block size-2 rounded-full {{ group.dot }}"
                              aria-hidden="true"
                            ></span>
                            {{ group.lang }}
                          </span>
                        </td>
                      }
                      <td class="px-5 py-3 font-mono text-xs font-medium text-cobalt-deep">
                        {{ pkg.name }}
                      </td>
                      <td class="hidden px-5 py-3 text-ink-soft sm:table-cell">{{ pkg.desc }}</td>
                    </tr>
                  }
                }
              </tbody>
            </table>
          </div>

          <div class="grid content-start gap-5">
            <div
              class="rounded-[1.75rem] border border-line-warm bg-white p-6 shadow-card"
              appReveal="120"
            >
              <h3 class="font-display text-base font-bold text-ink">谁在使用</h3>
              <ul class="mt-4 flex flex-wrap gap-2">
                @for (a of adopters; track a) {
                  <li
                    class="rounded-full border border-line-warm bg-canvas/70 px-3 py-1.5 text-sm font-medium text-ink-soft transition-colors duration-300 hover:border-ember/40 hover:text-ink"
                  >
                    {{ a }}
                  </li>
                }
              </ul>
              <p class="mt-4 text-pretty text-xs leading-relaxed text-ink-mute">
                Gemini 的生成式界面、Atlassian 与 Alation 的智能体产品、字节跳动的跨端实践，以及
                AG-UI / CopilotKit 社区集成。
              </p>
            </div>
            <div
              class="rounded-[1.75rem] border border-line-warm bg-white p-6 shadow-card"
              appReveal="200"
            >
              <h3 class="font-display text-base font-bold text-ink">演进路线图</h3>
              <ul class="mt-4 grid gap-2.5 text-sm text-ink-soft">
                @for (item of roadmap; track item) {
                  <li class="flex gap-2.5">
                    <span
                      class="mt-2 inline-block size-1.5 shrink-0 rotate-45 bg-saffron"
                      aria-hidden="true"
                    ></span>
                    <span>{{ item }}</span>
                  </li>
                }
              </ul>
              <a
                routerLink="/docs/ecosystem"
                class="group mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-cobalt-deep underline decoration-cobalt-deep/30 underline-offset-4 transition-colors duration-300 hover:decoration-cobalt-deep"
              >
                <span>社区项目完整名单</span>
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
            </div>
          </div>
        </div>
      </div>

      <div class="relative mx-auto mt-14 max-w-7xl px-4 sm:px-6" appReveal="260">
        <div
          class="grain relative overflow-hidden rounded-[2rem] border border-white/10 bg-ink-950 px-6 py-14 text-center shadow-panel sm:px-12 lg:py-20"
        >
          <div class="dot-grid-dark absolute inset-0" aria-hidden="true"></div>
          <div
            class="pointer-events-none absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-ember/20 blur-[100px]"
            aria-hidden="true"
          ></div>
          <div
            class="pointer-events-none absolute -top-24 -right-16 h-72 w-72 rounded-full bg-cobalt/25 blur-[100px]"
            aria-hidden="true"
          ></div>
          <span
            class="pointer-events-none absolute inset-x-0 -bottom-10 font-display text-[9rem] leading-none font-bold tracking-tighter text-white/[0.03] select-none sm:text-[13rem]"
            aria-hidden="true"
            >A2UI</span
          >
          <div class="relative mx-auto max-w-2xl">
            <span
              class="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-[11px] font-semibold text-white/60"
            >
              <span class="inline-block size-1.5 rounded-full bg-jade" aria-hidden="true"></span>
              Apache-2.0 开源协议 · 跨端原生渲染
            </span>
            <h2
              class="mt-5 text-balance font-display text-3xl font-bold tracking-tight text-white sm:text-4xl"
            >
              把生成式 UI <span class="text-gradient-ember">带进你的应用</span>
            </h2>
            <p
              class="mx-auto mt-4 max-w-xl text-pretty text-sm leading-relaxed text-white/50 sm:text-base"
            >
              五分钟跑通官方全栈示例，或直接在本站 Playground 里逐条检视协议消息流。
            </p>
            <div class="mt-8 flex flex-wrap justify-center gap-3">
              <a routerLink="/docs/quickstart" class="btn btn-ember">
                <span>快速开始</span>
                <svg
                  viewBox="0 0 16 16"
                  class="size-4"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  aria-hidden="true"
                >
                  <path d="M3 8h9M8.5 4.5 12 8l-3.5 3.5" />
                </svg>
              </a>
              <a routerLink="/playground" class="btn btn-ghost-dark">打开 Playground</a>
              <a
                href="https://github.com/a2ui-project/a2ui"
                target="_blank"
                rel="noopener"
                class="btn btn-ghost-light"
              >
                <svg viewBox="0 0 16 16" class="size-4 fill-current" aria-hidden="true">
                  <path
                    d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z"
                  />
                </svg>
                <span>Star on GitHub</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class Ecosystem {
  protected readonly packages = [
    {
      lang: 'TypeScript',
      dot: 'bg-cobalt',
      items: [
        { name: '@a2ui/web_core', desc: '协议消息、状态、表达式与基础目录' },
        { name: '@a2ui/angular', desc: 'Angular 渲染器' },
        { name: '@a2ui/react', desc: 'React 渲染器' },
        { name: '@a2ui/lit', desc: 'Lit Web Components 渲染器' },
        { name: '@a2ui/agent', desc: 'Agent SDK：目录协商、提示词、编译' },
        { name: '@a2ui/catalog-mcp', desc: 'MCP 工具调用目录' },
      ],
    },
    {
      lang: 'Python',
      dot: 'bg-saffron',
      items: [
        { name: 'a2ui-core', desc: '协议与数据绑定核心' },
        { name: 'a2ui-agent-sdk', desc: 'Agent SDK' },
        { name: 'a2ui-a2a / a2ui-adk', desc: 'A2A 与 Google ADK 集成' },
      ],
    },
    {
      lang: 'Dart / Swift / Kotlin',
      dot: 'bg-jade',
      items: [
        { name: 'a2ui_flutter', desc: 'Flutter 渲染器（配合 a2ui_core）' },
        { name: 'A2UISwiftUI', desc: 'SwiftUI 渲染器（SPM 分发）' },
        { name: 'androidx.a2ui.compose', desc: 'Jetpack Compose 渲染器' },
      ],
    },
  ];
  protected readonly packageCount = this.packages.reduce(
    (total, group) => total + group.items.length,
    0,
  );
  protected readonly adopters = [
    'Google Gemini',
    'Atlassian',
    'Alation',
    'ByteDance',
    'AG-UI / CopilotKit',
    'Flutter GenUI',
  ];
  protected readonly roadmap = [
    '协议 v1.1：需求征集中',
    '跨框架模板引擎与标准原语',
    '沙箱化组件逻辑',
    'MCP Apps 与 A2UI 互相嵌入',
    'CLI：Schema 校验、代码生成、本地预览',
  ];
}
