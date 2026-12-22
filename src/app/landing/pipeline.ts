import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { RevealDirective } from '../shared/reveal.directive';

@Component({
  selector: 'app-pipeline',
  imports: [RevealDirective, RouterLink],
  template: `
    <section class="relative overflow-hidden bg-ink-950 py-20 text-white lg:py-28" id="how">
      <div class="dot-grid-dark absolute inset-0" aria-hidden="true"></div>
      <div
        class="pointer-events-none absolute -top-32 left-1/2 h-80 w-[40rem] -translate-x-1/2 rounded-full bg-cobalt/15 blur-[110px]"
        aria-hidden="true"
      ></div>
      <div
        class="pointer-events-none absolute right-[-8rem] bottom-[-6rem] h-80 w-80 rounded-full bg-ember/12 blur-[100px]"
        aria-hidden="true"
      ></div>

      <div class="relative mx-auto max-w-7xl px-4 sm:px-6">
        <div class="max-w-2xl" appReveal>
          <p
            class="inline-flex items-center gap-2.5 font-mono text-[11px] font-semibold tracking-[0.2em] text-ember-glow uppercase"
          >
            <span class="inline-block h-px w-6 bg-ember" aria-hidden="true"></span>
            02 / 架构管线
          </p>
          <h2
            class="mt-4 text-balance font-display text-3xl font-bold tracking-tight sm:text-4xl lg:text-[2.75rem]"
          >
            一次请求的<span class="text-gradient-ember">旅程</span>
          </h2>
          <p class="mt-4 text-pretty text-base leading-relaxed text-white/55">
            从用户的一句话到可交互的原生界面，A2UI 把生成式 UI 拆成三段清晰的管线。
            以「柏林飞旧金山，今天出发，返程两张票」为例：
          </p>
        </div>

        <div class="mt-10 flex" appReveal="80">
          <div
            class="inline-flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 backdrop-blur"
          >
            <span
              class="inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-ember/15 font-mono text-[11px] font-bold text-ember-glow"
              >你</span
            >
            <p class="text-sm text-white/75">「柏林飞旧金山，今天出发，返程两张票。」</p>
          </div>
        </div>

        <div
          class="mt-8 grid grid-cols-1 gap-4 lg:grid-cols-[1fr_auto_1fr_auto_1fr] lg:items-stretch lg:gap-0"
        >
          <article
            class="group relative flex min-w-0 flex-col rounded-[1.75rem] border border-white/10 bg-white/[0.03] p-6 backdrop-blur transition-all duration-500 hover:-translate-y-1 hover:border-ember/40 hover:bg-white/[0.05]"
            appReveal
          >
            <div class="flex items-center justify-between gap-3">
              <div class="flex items-center gap-3">
                <span
                  class="flex size-10 items-center justify-center rounded-xl border border-ember/25 bg-ember/10 text-ember-glow"
                >
                  <svg
                    viewBox="0 0 24 24"
                    class="size-5"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.8"
                    aria-hidden="true"
                  >
                    <path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z" />
                    <path d="M19 15l.9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9L19 15z" />
                  </svg>
                </span>
                <div>
                  <p class="font-mono text-[10px] tracking-[0.18em] text-white/35 uppercase">
                    Inference
                  </p>
                  <h3 class="font-display text-lg font-bold">推理</h3>
                </div>
              </div>
              <span
                class="rounded-md border border-ember/25 bg-ember/10 px-2 py-0.5 font-mono text-[11px] font-semibold tabular-nums text-ember-glow"
                >01</span
              >
            </div>
            <p class="mt-4 text-pretty text-sm leading-relaxed text-white/55">
              智能体调用业务工具（航班查询），判断「此刻一个表单比一段文字更有用」，
              再让模型按目录生成的技能输出 Express DSL 或 JSON。
            </p>
            <div class="mt-auto pt-5">
              <div
                class="code-panel rounded-xl border border-white/8 p-3.5 text-[11px] leading-relaxed"
              >
                <pre class="overflow-x-auto"><code><span class="tok-com">&lt;a2ui&gt;</span>
<span class="tok-key">$/out/price</span> = <span class="tok-str">"$680"</span>
root = <span class="tok-fn">Card</span>(<span class="tok-fn">Column</span>([
  <span class="tok-fn">Text</span>(<span class="tok-str">"柏林 → 旧金山"</span>),
  <span class="tok-fn">Button</span>(<span class="tok-str">"确认预订"</span>, action=<span class="tok-fn">Event</span>(<span class="tok-str">"confirm_booking"</span>))
]))
<span class="tok-com">&lt;/a2ui&gt;</span></code></pre>
              </div>
            </div>
          </article>

          <div class="flex justify-center lg:hidden" aria-hidden="true">
            <svg width="24" height="36" viewBox="0 0 24 36" class="text-ember/70">
              <path
                d="M12 2v26"
                stroke="currentColor"
                stroke-width="2"
                stroke-dasharray="6 6"
                class="animate-flow"
              />
              <path d="M6 28l6 8 6-8z" fill="currentColor" />
            </svg>
          </div>

          <div class="hidden items-center px-2 lg:flex" aria-hidden="true">
            <svg width="44" height="24" viewBox="0 0 44 24" class="text-ember/70">
              <path
                d="M2 12h34"
                stroke="currentColor"
                stroke-width="2"
                stroke-dasharray="6 6"
                class="animate-flow"
              />
              <path d="M36 6l8 6-8 6z" fill="currentColor" />
            </svg>
          </div>

          <article
            class="group relative flex min-w-0 flex-col rounded-[1.75rem] border border-white/10 bg-white/[0.03] p-6 backdrop-blur transition-all duration-500 hover:-translate-y-1 hover:border-cobalt-glow/40 hover:bg-white/[0.05]"
            appReveal="120"
          >
            <div class="flex items-center justify-between gap-3">
              <div class="flex items-center gap-3">
                <span
                  class="flex size-10 items-center justify-center rounded-xl border border-cobalt/25 bg-cobalt/10 text-cobalt-glow"
                >
                  <svg
                    viewBox="0 0 24 24"
                    class="size-5"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.8"
                    aria-hidden="true"
                  >
                    <path d="M4 12h6l2-7 4 14 2-7h2" />
                    <circle cx="4" cy="12" r="1.6" fill="currentColor" />
                    <circle cx="20" cy="12" r="1.6" fill="currentColor" />
                  </svg>
                </span>
                <div>
                  <p class="font-mono text-[10px] tracking-[0.18em] text-white/35 uppercase">
                    Transport
                  </p>
                  <h3 class="font-display text-lg font-bold">传输</h3>
                </div>
              </div>
              <span
                class="rounded-md border border-cobalt/25 bg-cobalt/10 px-2 py-0.5 font-mono text-[11px] font-semibold tabular-nums text-cobalt-glow"
                >02</span
              >
            </div>
            <p class="mt-4 text-pretty text-sm leading-relaxed text-white/55">
              Agent SDK 边解析边校验：组件必须在目录里、属性必须符合 Schema。 编译成 wire
              消息后，经你选择的传输层送达客户端。
            </p>
            <div class="mt-auto pt-5">
              <div class="flex flex-wrap gap-1.5">
                @for (t of transports; track t) {
                  <span
                    class="rounded-lg border border-cobalt/25 bg-cobalt/10 px-2.5 py-1 font-mono text-[11px] font-medium text-cobalt-glow"
                    >{{ t }}</span
                  >
                }
              </div>
              <div
                class="mt-3 grid gap-1.5 rounded-xl border border-white/8 bg-ink-950/60 p-3 font-mono text-[11px]"
              >
                <p class="flex items-center gap-2 text-white/55">
                  <span class="inline-block size-1.5 rounded-full bg-cobalt-bright"></span
                  >createSurface
                </p>
                <p class="flex items-center gap-2 text-white/55">
                  <span class="inline-block size-1.5 rounded-full bg-cobalt-bright"></span
                  >updateComponents
                </p>
                <p class="flex items-center gap-2 text-white/55">
                  <span class="inline-block size-1.5 rounded-full bg-cobalt-bright"></span
                  >updateDataModel
                </p>
              </div>
            </div>
          </article>

          <div class="flex justify-center lg:hidden" aria-hidden="true">
            <svg width="24" height="36" viewBox="0 0 24 36" class="text-jade/70">
              <path
                d="M12 2v26"
                stroke="currentColor"
                stroke-width="2"
                stroke-dasharray="6 6"
                class="animate-flow"
              />
              <path d="M6 28l6 8 6-8z" fill="currentColor" />
            </svg>
          </div>

          <div class="hidden items-center px-2 lg:flex" aria-hidden="true">
            <svg width="44" height="24" viewBox="0 0 44 24" class="text-jade/70">
              <path
                d="M2 12h34"
                stroke="currentColor"
                stroke-width="2"
                stroke-dasharray="6 6"
                class="animate-flow"
              />
              <path d="M36 6l8 6-8 6z" fill="currentColor" />
            </svg>
          </div>

          <article
            class="group relative flex min-w-0 flex-col rounded-[1.75rem] border border-white/10 bg-white/[0.03] p-6 backdrop-blur transition-all duration-500 hover:-translate-y-1 hover:border-jade/40 hover:bg-white/[0.05]"
            appReveal="240"
          >
            <div class="flex items-center justify-between gap-3">
              <div class="flex items-center gap-3">
                <span
                  class="flex size-10 items-center justify-center rounded-xl border border-jade/25 bg-jade/10 text-jade-glow"
                >
                  <svg
                    viewBox="0 0 24 24"
                    class="size-5"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.8"
                    aria-hidden="true"
                  >
                    <rect x="3" y="4" width="18" height="14" rx="2" />
                    <path d="M3 9h18M8 21h8" />
                  </svg>
                </span>
                <div>
                  <p class="font-mono text-[10px] tracking-[0.18em] text-white/35 uppercase">
                    Rendering
                  </p>
                  <h3 class="font-display text-lg font-bold">渲染</h3>
                </div>
              </div>
              <span
                class="rounded-md border border-jade/25 bg-jade/10 px-2 py-0.5 font-mono text-[11px] font-semibold tabular-nums text-jade-glow"
                >03</span
              >
            </div>
            <p class="mt-4 text-pretty text-sm leading-relaxed text-white/55">
              渲染器在 surface 中解析组件树、绑定数据模型，用原生控件绘制。
              用户改动本地即时生效；点击按钮才把 action 发回智能体。
            </p>
            <div class="mt-auto pt-5">
              <div
                class="rounded-xl border border-white/10 bg-white p-3.5 text-ink shadow-[0_16px_40px_-20px_rgb(0_0_0/0.7)]"
              >
                <div class="flex items-center justify-between gap-3">
                  <div>
                    <p class="font-display text-sm font-bold text-ink">柏林 → 旧金山</p>
                    <p class="mt-0.5 font-mono text-[10px] text-ink-mute">LH458 · 直飞 · 2 人</p>
                  </div>
                  <span
                    class="rounded-lg bg-jade-tint px-2 py-1 font-mono text-[11px] font-bold text-jade-deep"
                    >$680</span
                  >
                </div>
                <div class="mt-3 h-1.5 overflow-hidden rounded-full bg-mist">
                  <div class="h-full w-2/3 rounded-full bg-cobalt"></div>
                </div>
                <div class="mt-3 flex items-center justify-between">
                  <span class="font-mono text-[10px] text-ink-mute">乘客 2 人</span>
                  <span
                    class="rounded-lg bg-ember px-2.5 py-1.5 text-[11px] font-semibold text-white"
                    >确认预订</span
                  >
                </div>
              </div>
              <p class="mt-2 text-center font-mono text-[10px] text-white/35">
                native · Angular / React / Flutter
              </p>
            </div>
          </article>
        </div>

        <div
          class="mt-8 flex flex-col items-center justify-between gap-3 rounded-2xl border border-saffron/25 bg-saffron/[0.06] px-4 py-4 sm:flex-row sm:px-6"
          appReveal="300"
        >
          <div class="flex flex-wrap items-center justify-center gap-3">
            <span
              class="inline-flex items-center gap-1.5 rounded-lg bg-saffron/15 px-2.5 py-1 font-mono text-[11px] font-semibold text-saffron"
            >
              <span aria-hidden="true">↺</span>
              renderer → agent
            </span>
            <span class="text-sm text-white/65">action 沿原传输层回传，智能体继续下一轮生成</span>
          </div>
          <a
            routerLink="/docs/concepts"
            class="group inline-flex items-center gap-1.5 text-sm font-semibold text-white transition-colors duration-300 hover:text-saffron"
          >
            <span>深入了解核心概念</span>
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
    </section>
  `,
})
export class Pipeline {
  protected readonly transports = ['A2A', 'AG-UI', 'MCP', 'WebSocket', 'REST'];
}
