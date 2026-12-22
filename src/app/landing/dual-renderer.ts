import {
  AfterViewInit,
  Component,
  OnDestroy,
  computed,
  effect,
  inject,
  signal,
} from '@angular/core';
import { A2uiRendererService, SurfaceComponent } from '@a2ui/angular';
import { ActionLogService } from '../core/action-log.service';
import { SCENARIOS } from '../core/scenarios';
import { formatContext } from '../core/format';
import { ReactIsland } from '../shared/react-island';
import { RevealDirective } from '../shared/reveal.directive';

@Component({
  selector: 'app-dual-renderer',
  imports: [SurfaceComponent, ReactIsland, RevealDirective],
  template: `
    <section class="relative overflow-hidden bg-canvas py-20 lg:py-28" id="dual">
      <div class="paper-grid absolute inset-0" aria-hidden="true"></div>

      <div class="relative mx-auto max-w-7xl px-4 sm:px-6">
        <div class="flex flex-wrap items-end justify-between gap-6" appReveal>
          <div class="max-w-2xl">
            <p
              class="inline-flex items-center gap-2.5 font-mono text-[11px] font-semibold tracking-[0.2em] text-ember-deep uppercase"
            >
              <span class="inline-block h-px w-6 bg-ember" aria-hidden="true"></span>
              03 / 双引擎实测
            </p>
            <h2
              class="mt-4 text-balance font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl lg:text-[2.75rem]"
            >
              同一份 JSON，<span class="text-gradient-ink">两套渲染器</span>
            </h2>
            <p class="mt-4 text-pretty leading-relaxed text-ink-soft">
              下面两个界面由<strong class="font-semibold text-ink">同一条消息流</strong>驱动：左侧走
              <code
                class="rounded-md border border-cobalt/15 bg-cobalt-tint px-1.5 py-0.5 font-mono text-xs text-cobalt-deep"
                >&#64;a2ui/angular</code
              >
              的渲染服务与 Surface 组件，右侧走
              <code
                class="rounded-md border border-cobalt/15 bg-cobalt-tint px-1.5 py-0.5 font-mono text-xs text-cobalt-deep"
                >&#64;a2ui/react</code
              >
              的 MessageProcessor。基础目录以通用 Web
              组件实现，两套渲染器各自独立挂载、互不共享状态。填写表单、点击按钮，观察 action
              实时回传。
            </p>
          </div>
          <button type="button" (click)="replay()" class="btn btn-ink">
            <svg
              viewBox="0 0 24 24"
              class="size-4"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path d="M3 12a9 9 0 1 0 3-6.7" />
              <path d="M3 4v5h5" />
            </svg>
            重新放流
          </button>
        </div>

        <div class="mt-10 grid gap-5 lg:grid-cols-2">
          <div
            class="group min-w-0 overflow-hidden rounded-[1.75rem] border border-line-warm bg-white shadow-card transition-all duration-500 hover:-translate-y-1 hover:border-ember/35 hover:shadow-lift"
            appReveal
          >
            <div
              class="flex items-center gap-2.5 border-b border-line-warm bg-canvas/60 px-5 py-3.5"
            >
              <span class="inline-block size-2.5 rounded-full bg-ember" aria-hidden="true"></span>
              <h3 class="font-display text-sm font-bold text-ink">Angular 渲染器</h3>
              <span class="ml-auto font-mono text-[11px] text-ink-mute"
                >&#64;a2ui/angular · Surface 宿主</span
              >
            </div>
            <div
              class="a2ui-frame m-4 min-h-72 rounded-2xl border border-line-warm bg-white p-4 text-ink sm:m-5 sm:p-5"
            >
              @if (ready()) {
                <a2ui-v09-surface surfaceId="restaurant-demo" />
              } @else {
                <div class="grid gap-3" aria-hidden="true">
                  <div class="h-5 w-2/5 animate-pulse rounded bg-mist"></div>
                  <div class="h-24 animate-pulse rounded-lg bg-mist"></div>
                  <div class="h-9 w-28 animate-pulse rounded-lg bg-mist"></div>
                </div>
              }
            </div>
          </div>

          <div
            class="group min-w-0 overflow-hidden rounded-[1.75rem] border border-line-warm bg-white shadow-card transition-all duration-500 hover:-translate-y-1 hover:border-cobalt/35 hover:shadow-lift"
            appReveal="140"
          >
            <div
              class="flex items-center gap-2.5 border-b border-line-warm bg-canvas/60 px-5 py-3.5"
            >
              <span
                class="inline-block size-2.5 rounded-full bg-cobalt-bright"
                aria-hidden="true"
              ></span>
              <h3 class="font-display text-sm font-bold text-ink">React 渲染器</h3>
              <span class="ml-auto font-mono text-[11px] text-ink-mute"
                >&#64;a2ui/react · React 19</span
              >
            </div>
            <div
              class="a2ui-frame m-4 min-h-72 rounded-2xl border border-line-warm bg-white p-4 text-ink sm:m-5 sm:p-5"
            >
              <app-react-island kind="surface" [islandProps]="reactProps()" />
            </div>
          </div>
        </div>

        <div
          class="mt-5 overflow-hidden rounded-[1.75rem] border border-white/10 bg-ink-950 p-5 shadow-panel sm:p-6"
          [class.action-flash]="logFlash()"
          appReveal="220"
        >
          <div class="flex flex-wrap items-center gap-3">
            <span class="inline-block size-2 rounded-full bg-saffron" aria-hidden="true"></span>
            <h3 class="font-mono text-xs font-semibold tracking-[0.16em] text-saffron uppercase">
              action 回传日志
            </h3>
            <span class="font-mono text-[11px] text-white/35">renderer → agent</span>
            @if (actionLog.entries().length > 0) {
              <button
                type="button"
                (click)="actionLog.clear()"
                class="pressable ml-auto rounded-full border border-white/10 px-3 py-1 font-mono text-[11px] text-white/45 transition-colors duration-300 hover:border-ember/50 hover:text-ember-glow"
              >
                清空
              </button>
            }
          </div>
          @if (actionLog.entries().length === 0) {
            <p class="mt-3 text-sm text-white/45">
              还没有收到
              action。填写表单并点击任意一侧的「提交订位」按钮，观察事件如何回传给智能体。
            </p>
          } @else {
            <ul class="mt-3 grid gap-2">
              @for (entry of actionLog.entries().slice(0, 4); track entry.id) {
                <li
                  class="animate-rise flex flex-wrap items-center gap-2.5 rounded-xl border border-white/8 bg-white/[0.03] px-3.5 py-2.5 font-mono text-[11px]"
                >
                  <span
                    class="rounded-md px-2 py-0.5 font-semibold {{
                      entry.from === 'angular'
                        ? 'bg-ember/15 text-ember-glow'
                        : 'bg-cobalt/15 text-cobalt-glow'
                    }}"
                    >{{ entry.from }}</span
                  >
                  <span class="font-semibold text-saffron">{{ entry.name }}</span>
                  <span class="text-white/35">← {{ entry.sourceComponentId }}</span>
                  <span class="min-w-0 flex-1 truncate text-white/45"
                    >{{ '{' }}{{ formatContext(entry.context) }}{{ '}' }}</span
                  >
                  <span class="tabular-nums text-white/30">{{
                    entry.timestamp.slice(11, 19)
                  }}</span>
                </li>
              }
            </ul>
          }
        </div>
      </div>
    </section>
  `,
})
export class DualRenderer implements AfterViewInit, OnDestroy {
  private readonly renderer = inject(A2uiRendererService);
  protected readonly actionLog = inject(ActionLogService);
  private readonly scenario = SCENARIOS[1];
  private readonly resetToken = signal(0);
  // The Angular surface host must not mount before processMessages() creates it.
  protected readonly ready = signal(false);
  protected readonly logFlash = signal(false);
  private lastActionId = 0;
  private flashTimer?: ReturnType<typeof setTimeout>;

  protected readonly reactProps = computed(() => ({
    messages: structuredClone(this.scenario.messages),
    resetKey: this.resetToken(),
    onAction: (action: Record<string, unknown>) => this.actionLog.add(action, 'react'),
  }));

  constructor() {
    this.lastActionId = this.actionLog.entries()[0]?.id ?? 0;
    effect(() => {
      const latest = this.actionLog.entries()[0];
      if (!latest || latest.id <= this.lastActionId) return;
      this.lastActionId = latest.id;
      if (latest.surfaceId !== 'restaurant-demo') return;
      this.logFlash.set(true);
      clearTimeout(this.flashTimer);
      this.flashTimer = setTimeout(() => this.logFlash.set(false), 1400);
    });
  }

  ngAfterViewInit(): void {
    this.renderer.processMessages(structuredClone(this.scenario.messages));
    this.ready.set(true);
  }

  ngOnDestroy(): void {
    clearTimeout(this.flashTimer);
    this.renderer.processMessages([
      { version: '1.0', deleteSurface: { surfaceId: 'restaurant-demo' } },
    ]);
  }

  protected replay(): void {
    this.renderer.processMessages([
      { version: '1.0', deleteSurface: { surfaceId: 'restaurant-demo' } },
    ]);
    this.renderer.processMessages(structuredClone(this.scenario.messages));
    this.resetToken.update((t) => t + 1);
  }

  protected readonly formatContext = formatContext;
}
