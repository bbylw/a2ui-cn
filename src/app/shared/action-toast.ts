import { Component, OnDestroy, computed, effect, inject, signal } from '@angular/core';
import { ActionEntry, ActionLogService } from '../core/action-log.service';
import { formatContext } from '../core/format';

@Component({
  selector: 'app-action-toast',
  template: `
    @for (entry of visible(); track entry.id) {
      <div
        class="animate-toast pointer-events-none fixed right-4 bottom-4 z-[70] w-[min(28rem,calc(100vw-2rem))] overflow-hidden rounded-2xl border border-saffron/30 bg-ink-950/95 font-mono text-[11px] text-white/70 shadow-panel backdrop-blur-xl sm:right-6 sm:bottom-6"
        role="status"
        aria-live="polite"
      >
        <div class="flex items-center gap-2 px-4 pt-3">
          <span
            class="inline-flex shrink-0 items-center gap-1.5 rounded-md bg-saffron/15 px-2 py-0.5 font-semibold text-saffron"
          >
            <span
              class="inline-block size-1.5 rounded-full bg-saffron animate-live"
              aria-hidden="true"
            ></span>
            action 已回传
          </span>
          <span class="truncate font-semibold text-white">{{ entry.name }}</span>
          <span
            class="ml-auto shrink-0 rounded-md px-1.5 py-0.5 text-[10px] font-semibold {{
              entry.from === 'angular'
                ? 'bg-ember/15 text-ember-glow'
                : 'bg-cobalt/15 text-cobalt-glow'
            }}"
            >{{ entry.from }}</span
          >
        </div>
        <p class="truncate px-4 pt-1.5 pb-3 text-white/50">
          {{ '{' }}{{ formatContext(entry.context) }}{{ '}' }}
        </p>
        <div class="h-0.5 w-full bg-white/5" aria-hidden="true">
          <div class="toast-timer h-full bg-gradient-to-r from-saffron to-ember"></div>
        </div>
      </div>
    }
  `,
})
export class ActionToast implements OnDestroy {
  private readonly actionLog = inject(ActionLogService);
  private readonly toast = signal<ActionEntry | null>(null);
  protected readonly formatContext = formatContext;
  protected readonly visible = computed(() => {
    const entry = this.toast();
    return entry ? [entry] : [];
  });
  private lastId = 0;
  private timer?: ReturnType<typeof setTimeout>;

  constructor() {
    this.lastId = this.actionLog.entries()[0]?.id ?? 0;
    effect(() => {
      const latest = this.actionLog.entries()[0];
      if (!latest || latest.id <= this.lastId) return;
      this.lastId = latest.id;
      this.toast.set(latest);
      clearTimeout(this.timer);
      this.timer = setTimeout(() => this.toast.set(null), 3600);
    });
  }

  ngOnDestroy(): void {
    clearTimeout(this.timer);
  }
}
