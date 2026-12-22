import { Component, OnDestroy, computed, effect, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { A2uiRendererService, SurfaceComponent } from '@a2ui/angular';
import { ActionLogService } from '../core/action-log.service';
import { SCENARIOS } from '../core/scenarios';
import { formatContext } from '../core/format';
import { ReactIsland } from '../shared/react-island';

interface StreamState {
  scenarioId: string;
  resetToken: number;
  messages: Record<string, unknown>[];
}

@Component({
  selector: 'app-playground-page',
  imports: [RouterLink, SurfaceComponent, ReactIsland],
  template: `
    <div class="relative min-h-screen bg-canvas">
      <div
        class="paper-grid pointer-events-none absolute inset-x-0 top-0 h-[26rem]"
        aria-hidden="true"
      ></div>
      <div class="relative mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <header class="mb-9 max-w-3xl">
          <p
            class="inline-flex items-center gap-2.5 font-mono text-[11px] font-semibold tracking-[0.2em] text-ember-deep uppercase"
          >
            <span class="inline-block h-px w-6 bg-ember" aria-hidden="true"></span>
            实践 / Playground
          </p>
          <h1
            class="mt-4 text-balance font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl lg:text-[2.75rem]"
          >
            协议 <span class="text-gradient-ink">Playground</span>
          </h1>
          <p class="mt-4 text-pretty leading-relaxed text-ink-soft">
            左侧控制台逐条发送真实的 A2UI v1.0 消息，右侧两套渲染器同时渲染：
            <strong class="font-semibold text-ink">&#64;a2ui/angular</strong> 与
            <strong class="font-semibold text-ink">&#64;a2ui/react</strong>，各自独立维护 surface
            状态。 支持暂停、单步、跳转到任意消息，或在 JSON 编辑器里编写自己的消息流。
            点击界面里的按钮，action 会实时出现在下方日志中。
          </p>
        </header>

        <div class="grid items-start gap-6 lg:grid-cols-[minmax(0,460px)_minmax(0,1fr)]">
          <app-react-island
            kind="playground"
            class="min-w-0 lg:sticky lg:top-24"
            [islandProps]="consoleProps"
          />

          <div class="grid min-w-0 gap-6">
            @if (showAngular()) {
              <section
                class="overflow-hidden rounded-[1.75rem] border border-white/10 bg-ink-950 shadow-panel"
              >
                <div class="flex items-center gap-2.5 border-b border-white/8 px-5 py-3.5">
                  <span
                    class="inline-block size-2.5 rounded-full bg-ember"
                    aria-hidden="true"
                  ></span>
                  <h2 class="font-display text-sm font-bold text-white">Angular 渲染器</h2>
                  <span class="ml-auto font-mono text-[11px] text-white/35"
                    >&#64;a2ui/angular · v1.0</span
                  >
                </div>
                <div
                  class="a2ui-frame m-4 min-h-64 rounded-2xl bg-white p-4 text-ink sm:m-5 sm:p-5"
                >
                  @if (angularError(); as err) {
                    <div
                      role="alert"
                      class="rounded-xl border border-ember/30 bg-ember-tint px-3 py-2 font-mono text-xs text-ember-deep"
                    >
                      渲染错误：{{ err }}
                    </div>
                  }
                  @if (angularReady()) {
                    @if (surfaceId(); as sid) {
                      @for (key of [surfaceKey()]; track key) {
                        <a2ui-v09-surface [surfaceId]="sid" />
                      }
                    }
                  } @else if (!angularError()) {
                    <div class="grid gap-3" aria-hidden="true">
                      <div class="h-5 w-2/5 animate-pulse rounded bg-mist"></div>
                      <div class="h-20 animate-pulse rounded-lg bg-mist"></div>
                      <div class="h-9 animate-pulse rounded-lg bg-mist"></div>
                    </div>
                  }
                </div>
              </section>
            }

            @if (showReact()) {
              <section
                class="overflow-hidden rounded-[1.75rem] border border-white/10 bg-ink-950 shadow-panel"
              >
                <div class="flex items-center gap-2.5 border-b border-white/8 px-5 py-3.5">
                  <span
                    class="inline-block size-2.5 rounded-full bg-cobalt-bright"
                    aria-hidden="true"
                  ></span>
                  <h2 class="font-display text-sm font-bold text-white">React 渲染器</h2>
                  <span class="ml-auto font-mono text-[11px] text-white/35"
                    >&#64;a2ui/react · React 19</span
                  >
                </div>
                <div
                  class="a2ui-frame m-4 min-h-64 rounded-2xl bg-white p-4 text-ink sm:m-5 sm:p-5"
                >
                  <app-react-island kind="surface" [islandProps]="reactPreviewProps()" />
                </div>
              </section>
            }

            @if (!showAngular() && !showReact()) {
              <div
                class="rounded-[1.75rem] border border-dashed border-line-cool bg-white p-8 text-center text-sm text-ink-soft"
              >
                两个预览都已关闭。打开控制台里的「Angular 预览」或「React 预览」开关即可恢复。
              </div>
            }

            <section
              class="overflow-hidden rounded-[1.75rem] border border-white/10 bg-ink-950 p-5 shadow-panel sm:p-6"
              [class.action-flash]="logFlash()"
            >
              <div class="flex flex-wrap items-center gap-3">
                <span class="inline-block size-2 rounded-full bg-saffron" aria-hidden="true"></span>
                <h2
                  class="font-mono text-xs font-semibold tracking-[0.16em] text-saffron uppercase"
                >
                  action 回传日志
                </h2>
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
                  还没有收到 action。等消息流播放出按钮后，点击任意一侧界面上的按钮试试。
                </p>
              } @else {
                <ul class="mt-3 grid gap-2">
                  @for (entry of actionLog.entries().slice(0, 6); track entry.id) {
                    <li
                      class="flex flex-wrap items-center gap-2.5 rounded-xl border border-white/8 bg-white/[0.03] px-3.5 py-2.5 font-mono text-[11px]"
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
                      <span class="text-white/35">来自 {{ entry.sourceComponentId }}</span>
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
            </section>

            <p class="text-xs leading-relaxed text-ink-mute">
              消息与组件 Schema 均符合 v1.0 基础目录。想系统了解这些消息，可阅读
              <a
                routerLink="/docs/messages"
                class="font-semibold text-cobalt-deep underline decoration-cobalt-deep/35 underline-offset-4 transition-colors duration-300 hover:decoration-cobalt-deep"
                >消息参考</a
              >。
            </p>
          </div>
        </div>
      </div>
    </div>
  `,
})
export class PlaygroundPage implements OnDestroy {
  private readonly renderer = inject(A2uiRendererService);
  protected readonly actionLog = inject(ActionLogService);

  protected readonly surfaceId = signal<string | null>(null);
  protected readonly angularError = signal<string | null>(null);
  protected readonly showAngular = signal(true);
  protected readonly showReact = signal(true);
  protected readonly processed = signal<Record<string, unknown>[]>([]);
  private readonly resetToken = signal(0);
  // createSurface (step 1) alone has no root component yet; mounting the host
  // before updateComponents (step 2) makes @a2ui/angular log "not found" warnings.
  protected readonly angularReady = computed(
    () => this.surfaceId() !== null && this.processed().length >= 2,
  );
  // Containers resolve their children on first render, so remount the surface
  // whenever another message arrives to reveal newly streamed components.
  protected readonly surfaceKey = computed(() => `${this.resetToken()}:${this.processed().length}`);

  protected readonly logFlash = signal(false);
  private activeSurfaceId: string | null = null;
  private lastToken = -1;
  private lastScenario = '';
  private lastCount = 0;
  private lastActionId = 0;
  private flashTimer?: ReturnType<typeof setTimeout>;

  constructor() {
    this.lastActionId = this.actionLog.entries()[0]?.id ?? 0;
    effect(() => {
      const latest = this.actionLog.entries()[0];
      if (!latest || latest.id <= this.lastActionId) return;
      this.lastActionId = latest.id;
      this.logFlash.set(true);
      clearTimeout(this.flashTimer);
      this.flashTimer = setTimeout(() => this.logFlash.set(false), 1400);
    });
  }

  protected readonly reactPreviewProps = computed(() => ({
    messages: structuredClone(this.processed()),
    resetKey: `${this.resetToken()}:${this.processed().length}`,
    onAction: (action: Record<string, unknown>) => this.actionLog.add(action, 'react'),
  }));

  protected readonly consoleProps = {
    scenarios: SCENARIOS,
    onStream: (state: StreamState) => this.handleStream(state),
    onVisibility: (visibility: { angular: boolean; react: boolean }) => {
      this.showAngular.set(visibility.angular);
      this.showReact.set(visibility.react);
    },
  };

  ngOnDestroy(): void {
    clearTimeout(this.flashTimer);
    if (this.activeSurfaceId) {
      this.renderer.processMessages([
        { version: '1.0', deleteSurface: { surfaceId: this.activeSurfaceId } },
      ]);
    }
  }

  protected readonly formatContext = formatContext;

  private handleStream(state: StreamState): void {
    const reset = state.resetToken !== this.lastToken || state.scenarioId !== this.lastScenario;
    if (reset) {
      if (this.activeSurfaceId) {
        this.renderer.processMessages([
          { version: '1.0', deleteSurface: { surfaceId: this.activeSurfaceId } },
        ]);
      }
      this.lastToken = state.resetToken;
      this.lastScenario = state.scenarioId;
      this.lastCount = 0;
      this.angularError.set(null);
    }
    const delta = state.messages.slice(this.lastCount);
    if (delta.length > 0) {
      try {
        this.renderer.processMessages(structuredClone(delta));
        this.angularError.set(null);
      } catch (err) {
        this.angularError.set(err instanceof Error ? err.message : String(err));
      }
      this.lastCount = state.messages.length;
    }
    const create = state.messages.find((m) => 'createSurface' in m) as
      { createSurface?: { surfaceId?: string } } | undefined;
    this.activeSurfaceId = create?.createSurface?.surfaceId ?? null;
    this.surfaceId.set(this.activeSurfaceId);
    this.processed.set(state.messages);
    this.resetToken.set(state.resetToken);
  }
}
