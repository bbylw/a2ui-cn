import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { RevealDirective } from '../shared/reveal.directive';

@Component({
  selector: 'app-philosophy',
  imports: [RevealDirective, RouterLink],
  template: `
    <section class="relative overflow-hidden bg-canvas py-20 lg:py-28" id="why">
      <div class="paper-grid absolute inset-0" aria-hidden="true"></div>
      <div class="relative mx-auto max-w-7xl px-4 sm:px-6">
        <div class="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between" appReveal>
          <div class="max-w-2xl">
            <p
              class="inline-flex items-center gap-2.5 font-mono text-[11px] font-semibold tracking-[0.2em] text-ember-deep uppercase"
            >
              <span class="inline-block h-px w-6 bg-ember" aria-hidden="true"></span>
              01 / 设计哲学
            </p>
            <h2
              class="mt-4 text-balance font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl lg:text-[2.75rem]"
            >
              为什么是 <span class="text-gradient-ink">A2UI</span>
            </h2>
            <p class="mt-4 text-pretty text-base leading-relaxed text-ink-soft">
              生成式 UI
              的老问题：要么让模型直接写代码（不安全），要么只能返回死板的工具卡片（不灵活）。A2UI
              用一份声明式协议同时解决两者。
            </p>
          </div>
          <a
            routerLink="/docs/concepts"
            class="group inline-flex items-center gap-2 self-start rounded-full border border-line-warm bg-white/70 px-4 py-2 text-sm font-semibold text-ink-soft transition-colors duration-300 hover:border-ember/40 hover:text-ember-deep lg:self-auto"
          >
            <span>核心概念</span>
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

        <div class="mt-12 grid gap-4 sm:gap-5 lg:grid-cols-12">
          <article
            class="group relative flex min-w-0 flex-col overflow-hidden rounded-[1.75rem] border border-line-warm/90 bg-white p-6 shadow-card transition-all duration-500 hover:-translate-y-1 hover:border-jade/35 hover:shadow-lift sm:p-8 lg:col-span-7"
            appReveal
          >
            <div class="flex items-start justify-between gap-4">
              <div class="max-w-lg">
                <span
                  class="inline-flex size-11 items-center justify-center rounded-2xl border border-jade/20 bg-jade-tint text-jade-deep"
                >
                  <svg
                    viewBox="0 0 24 24"
                    class="size-5"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.8"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M12 2L4 6v6c0 5.2 3.4 9.8 8 11 4.6-1.2 8-5.8 8-11V6l-8-4z" />
                    <path d="M9 12l2 2 4-4" />
                  </svg>
                </span>
                <h3 class="mt-5 font-display text-xl font-bold text-ink sm:text-2xl">
                  安全优先：目录即边界
                </h3>
                <p class="mt-3 text-pretty text-sm leading-relaxed text-ink-soft sm:text-[15px]">
                  应用开发者通过组件目录（Catalog）声明智能体「能画什么」。每个组件的属性都有 JSON
                  Schema，Agent SDK
                  在编译期逐一校验。智能体只能发送结构化数据，客户端永远不执行不可信代码。
                </p>
              </div>
              <span class="font-mono text-xs font-semibold tabular-nums text-ink-faint">01</span>
            </div>

            <div class="mt-7 rounded-2xl border border-line-warm bg-canvas/70 p-4 sm:p-5">
              <div
                class="flex flex-wrap items-center justify-between gap-2 border-b border-line-warm pb-3"
              >
                <span class="font-mono text-[11px] font-semibold text-ink-soft"
                  >catalog.json · 白名单契约</span
                >
                <span
                  class="inline-flex items-center gap-1.5 rounded-full border border-jade/25 bg-jade-tint px-2.5 py-0.5 font-mono text-[10px] font-semibold text-jade-deep"
                >
                  <svg
                    viewBox="0 0 16 16"
                    class="size-3"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    aria-hidden="true"
                  >
                    <path d="M3 8.5l3.5 3.5L13 5" />
                  </svg>
                  Schema 校验通过
                </span>
              </div>
              <div class="pop mt-4 flex flex-wrap gap-2">
                @for (ok of allowed; track ok) {
                  <span
                    class="inline-flex items-center gap-1.5 rounded-lg border border-jade/25 bg-white px-3 py-1.5 font-mono text-xs font-medium text-jade-deep shadow-2xs"
                  >
                    <svg
                      viewBox="0 0 16 16"
                      class="size-3.5"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2"
                      aria-hidden="true"
                    >
                      <path d="M3 8.5l3.5 3.5L13 5" />
                    </svg>
                    {{ ok }}
                  </span>
                }
              </div>
              <div
                class="pop mt-3 flex flex-wrap gap-2 border-t border-dashed border-line-warm pt-3"
              >
                @for (no of blocked; track no) {
                  <span
                    class="inline-flex items-center gap-1.5 rounded-lg border border-ember/20 bg-ember-tint/60 px-3 py-1.5 font-mono text-xs font-medium text-ember-deep line-through decoration-ember/40"
                  >
                    {{ no }}
                  </span>
                }
              </div>
            </div>
          </article>

          <article
            class="group relative flex min-w-0 flex-col overflow-hidden rounded-[1.75rem] border border-line-warm/90 bg-white p-6 shadow-card transition-all duration-500 hover:-translate-y-1 hover:border-saffron/50 hover:shadow-lift sm:p-8 lg:col-span-5"
            appReveal="80"
          >
            <div class="flex items-start justify-between gap-4">
              <div>
                <span
                  class="inline-flex size-11 items-center justify-center rounded-2xl border border-saffron/30 bg-saffron-tint text-saffron-deep"
                >
                  <svg
                    viewBox="0 0 24 24"
                    class="size-5"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.8"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M3 12h4l3-8 4 16 3-8h4" />
                  </svg>
                </span>
                <h3 class="mt-5 font-display text-xl font-bold text-ink sm:text-2xl">
                  流式渐进，边生成边可见
                </h3>
                <p class="mt-3 text-pretty text-sm leading-relaxed text-ink-soft sm:text-[15px]">
                  扁平的组件邻接表 +
                  独立的数据模型，让模型可以增量输出、随时修正。先出骨架，再填组件，最后补数据。
                </p>
              </div>
              <span class="font-mono text-xs font-semibold tabular-nums text-ink-faint">02</span>
            </div>

            <div class="mt-7 rounded-2xl border border-line-warm bg-canvas/70 p-4 sm:p-5">
              <div class="flex items-center justify-between border-b border-line-warm pb-3">
                <span class="font-mono text-[11px] font-semibold text-ink-soft"
                  >渐进式渲染 · Streaming JSONL</span
                >
                <span class="inline-flex items-center gap-1.5 font-mono text-[10px] text-ink-mute">
                  <span class="inline-block size-1.5 rounded-full bg-jade animate-live"></span>
                  live
                </span>
              </div>
              <div class="mt-5 grid gap-4">
                @for (stage of stages; track stage.label) {
                  <div>
                    <div
                      class="flex items-center justify-between font-mono text-[11px] text-ink-soft"
                    >
                      <span>{{ stage.label }}</span>
                      <span class="font-semibold tabular-nums">{{ stage.pct }}%</span>
                    </div>
                    <div class="mt-1.5 h-2.5 overflow-hidden rounded-full bg-white">
                      <div
                        class="grow-bar h-full rounded-full {{ stage.bar }}"
                        [attr.style]="'--bar-w: ' + stage.pct + '%'"
                      ></div>
                    </div>
                  </div>
                }
              </div>
            </div>
          </article>

          <article
            class="group relative flex min-w-0 flex-col overflow-hidden rounded-[1.75rem] border border-line-warm/90 bg-white p-6 shadow-card transition-all duration-500 hover:-translate-y-1 hover:border-ember/35 hover:shadow-lift sm:p-8 lg:col-span-5"
            appReveal="120"
          >
            <div class="flex items-start justify-between gap-4">
              <div>
                <span
                  class="inline-flex size-11 items-center justify-center rounded-2xl border border-ember/20 bg-ember-tint text-ember-deep"
                >
                  <svg
                    viewBox="0 0 24 24"
                    class="size-5"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.8"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M12 3l9 5-9 5-9-5 9-5z" />
                    <path d="M3 13l9 5 9-5" />
                  </svg>
                </span>
                <h3 class="mt-5 font-display text-xl font-bold text-ink sm:text-2xl">
                  原生渲染，跨平台一致
                </h3>
                <p class="mt-3 text-pretty text-sm leading-relaxed text-ink-soft sm:text-[15px]">
                  渲染器把组件映射为宿主框架的原生控件：React 元素、Angular 组件、Flutter
                  Widget、SwiftUI 视图……品牌样式、无障碍与交互习惯全部保留。
                </p>
              </div>
              <span class="font-mono text-xs font-semibold tabular-nums text-ink-faint">03</span>
            </div>

            <div class="code-panel mt-7 rounded-2xl border border-line-dark p-4 shadow-panel">
              <div class="flex items-center justify-between border-b border-white/8 pb-2.5">
                <span class="font-mono text-[11px] text-white/45"
                  >updateComponents · 同一份 JSON</span
                >
                <span class="font-mono text-[11px] text-cobalt-glow">v1.0</span>
              </div>
              <pre
                class="mt-3 overflow-x-auto font-mono text-[11px] leading-relaxed text-[#dbe4f0]"
              ><code>{{ '{' }}
  <span class="tok-key">"id"</span>: <span class="tok-str">"confirm"</span>,
  <span class="tok-key">"component"</span>: <span class="tok-str">"Button"</span>,
  <span class="tok-key">"variant"</span>: <span class="tok-str">"primary"</span>
{{ '}' }}</code></pre>
              <div class="mt-4 grid grid-cols-3 gap-2 border-t border-white/8 pt-4">
                @for (f of frameworks; track f.name) {
                  <div
                    class="rounded-xl border border-white/8 bg-white/[0.03] px-2 py-2.5 text-center transition-colors duration-300 hover:border-cobalt-glow/40"
                  >
                    <p class="inline-flex items-center gap-1.5 font-mono text-[10px] text-white/40">
                      <span
                        class="inline-block size-1.5 rounded-full {{ f.dot }}"
                        aria-hidden="true"
                      ></span>
                      {{ f.name }}
                    </p>
                    <p class="mt-1 font-mono text-[11px] font-semibold text-white">
                      {{ f.widget }}
                    </p>
                  </div>
                }
              </div>
            </div>
          </article>

          <article
            class="group relative flex min-w-0 flex-col overflow-hidden rounded-[1.75rem] border border-line-warm/90 bg-white p-6 shadow-card transition-all duration-500 hover:-translate-y-1 hover:border-cobalt/35 hover:shadow-lift sm:p-8 lg:col-span-7"
            appReveal="160"
          >
            <div class="flex items-start justify-between gap-4">
              <div class="max-w-lg">
                <span
                  class="inline-flex size-11 items-center justify-center rounded-2xl border border-cobalt/20 bg-cobalt-tint text-cobalt-deep"
                >
                  <svg
                    viewBox="0 0 24 24"
                    class="size-5"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.8"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M4 7h16M4 12h10M4 17h7" />
                    <path d="M17 14l3 3-3 3" />
                  </svg>
                </span>
                <h3 class="mt-5 font-display text-xl font-bold text-ink sm:text-2xl">
                  模型友好，少 token 高表达
                </h3>
                <p class="mt-3 text-pretty text-sm leading-relaxed text-ink-soft sm:text-[15px]">
                  配合 Express 等紧凑推理格式，模型用更短的 DSL 描述界面，SDK 在服务端编译为同一份
                  v1.0 消息；数据更新只发一条
                  <code
                    class="rounded-md border border-cobalt/15 bg-cobalt-tint px-1.5 py-0.5 font-mono text-xs font-medium text-cobalt-deep"
                    >updateDataModel</code
                  >，不必重发界面。
                </p>
              </div>
              <span class="font-mono text-xs font-semibold tabular-nums text-ink-faint">04</span>
            </div>

            <div
              class="mt-7 flex flex-1 flex-col rounded-2xl border border-line-warm bg-canvas/70 p-4 sm:p-5"
            >
              <div class="flex flex-wrap items-center justify-between gap-2">
                <span class="font-mono text-[11px] font-semibold text-ink-soft"
                  >官方 token 基准 · core_v1_0</span
                >
                <span
                  class="rounded-full border border-cobalt/20 bg-cobalt-tint px-2.5 py-0.5 font-mono text-[10px] font-semibold text-cobalt-deep"
                  >Pass@1 98.1% 持平</span
                >
              </div>
              <div class="mt-4 grid gap-3.5">
                @for (bar of tokenBars; track bar.label) {
                  <div>
                    <div
                      class="flex items-center justify-between font-mono text-[11px] text-ink-soft"
                    >
                      <span>{{ bar.label }}</span>
                      <span class="font-semibold tabular-nums text-ink"
                        >{{ bar.value
                        }}<span class="ml-1.5 text-ember-deep">{{ bar.delta }}</span></span
                      >
                    </div>
                    <div class="mt-1.5 h-2.5 overflow-hidden rounded-full bg-white">
                      <div
                        class="grow-bar h-full rounded-full {{ bar.bar }}"
                        [attr.style]="'--bar-w: ' + bar.pct + '%'"
                      ></div>
                    </div>
                  </div>
                }
              </div>
              <p class="mt-4 text-xs leading-relaxed text-ink-mute">
                输入 token 省 45.4%，代码 token 省 63.2%，准确率与评审得分不变。格式语法与基准细节见
                <a
                  routerLink="/docs/inference"
                  class="font-semibold text-cobalt-deep underline decoration-cobalt-deep/30 underline-offset-4 hover:decoration-cobalt-deep"
                  >推理格式</a
                >。
              </p>
              <div
                class="mt-auto flex flex-wrap items-center gap-2 border-t border-dashed border-line-warm pt-4 font-mono text-[10px] text-ink-mute"
              >
                <span
                  class="rounded-md border border-line-warm bg-white px-2 py-1 font-medium text-ink-soft"
                  >Express DSL</span
                >
                <svg
                  viewBox="0 0 16 16"
                  class="size-3 text-ink-faint"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.8"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  aria-hidden="true"
                >
                  <path d="M3 8h9M8.5 4.5 12 8l-3.5 3.5" />
                </svg>
                <span
                  class="rounded-md border border-cobalt/20 bg-cobalt-tint px-2 py-1 font-medium text-cobalt-deep"
                  >Agent SDK 编译</span
                >
                <svg
                  viewBox="0 0 16 16"
                  class="size-3 text-ink-faint"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.8"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  aria-hidden="true"
                >
                  <path d="M3 8h9M8.5 4.5 12 8l-3.5 3.5" />
                </svg>
                <span
                  class="rounded-md border border-jade/20 bg-jade-tint px-2 py-1 font-medium text-jade-deep"
                  >v1.0 消息</span
                >
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  `,
})
export class Philosophy {
  protected readonly allowed = ['Text', 'Card', 'Button', 'Slider', 'TextField', 'Tabs'];
  protected readonly blocked = ['eval()', '<script>', '任意 JS', 'iframe 注入'];
  protected readonly stages = [
    { label: 'createSurface · 骨架', pct: 25, bar: 'bg-saffron' },
    { label: 'updateComponents · 组件', pct: 70, bar: 'bg-ember' },
    { label: 'updateDataModel · 数据', pct: 100, bar: 'bg-jade' },
  ];
  protected readonly frameworks = [
    { name: 'React', widget: '<button>', dot: 'bg-cobalt-bright' },
    { name: 'Angular', widget: 'Surface 组件', dot: 'bg-ember' },
    { name: 'Flutter', widget: 'FilledButton', dot: 'bg-jade' },
  ];
  protected readonly tokenBars = [
    { label: 'Direct JSON · 代码 token', value: '807', delta: '', pct: 100, bar: 'bg-ink-600' },
    {
      label: 'Express · 代码 token',
      value: '297',
      delta: '−63.2%',
      pct: 37,
      bar: 'bg-gradient-to-r from-ember to-saffron',
    },
  ];
}
