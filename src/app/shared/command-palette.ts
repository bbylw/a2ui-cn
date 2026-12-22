import {
  Component,
  ElementRef,
  OnDestroy,
  afterNextRender,
  computed,
  inject,
  output,
  signal,
  viewChild,
} from '@angular/core';
import { Router } from '@angular/router';
import { NAV, type DocGroup, type DocLink } from '../docs/docs-nav';

interface PaletteGroup {
  title: string;
  links: DocLink[];
}

const QUICK: DocGroup = {
  title: '快捷入口',
  links: [
    { path: '/playground', label: 'Playground · 双渲染器' },
    { path: '/', label: '站点概览' },
  ],
};

@Component({
  selector: 'app-command-palette',
  template: `
    <div
      class="fixed inset-0 z-100 flex items-start justify-center px-4 pt-[12vh] sm:pt-[15vh]"
      role="dialog"
      aria-modal="true"
      aria-label="搜索文档"
    >
      <button
        type="button"
        class="absolute inset-0 cursor-default bg-ink-950/55 backdrop-blur-sm"
        (click)="close()"
        aria-label="关闭搜索"
        tabindex="-1"
      ></button>
      <div
        class="doc-menu relative w-full max-w-xl overflow-hidden rounded-2xl border border-line-warm bg-card shadow-panel"
      >
        <div class="flex items-center gap-3 border-b border-line-warm px-4 py-3.5">
          <svg
            viewBox="0 0 20 20"
            class="size-4 shrink-0 text-ink-faint"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <circle cx="9" cy="9" r="6" />
            <path d="m13.5 13.5 3.5 3.5" />
          </svg>
          <input
            #queryInput
            type="search"
            [value]="query()"
            (input)="onInput($event)"
            (keydown)="onKeydown($event)"
            placeholder="搜索文档、概念或页面…"
            aria-label="搜索文档"
            autocomplete="off"
            spellcheck="false"
            class="min-w-0 flex-1 bg-transparent text-sm text-ink outline-none placeholder:text-ink-faint"
          />
          <kbd
            class="rounded-md border border-line-warm bg-paper px-1.5 py-0.5 font-mono text-[10px] leading-none text-ink-mute"
            >ESC</kbd
          >
        </div>
        <div class="quiet-scroll max-h-[min(58vh,26rem)] overflow-y-auto p-2">
          @for (group of filtered(); track group.title) {
            <div class="mb-1 last:mb-0">
              <p
                class="px-3 pt-2 pb-1 font-mono text-[10px] font-semibold tracking-[0.16em] text-ink-faint uppercase"
              >
                {{ group.title }}
              </p>
              <ul>
                @for (link of group.links; track link.path) {
                  <li>
                    <button
                      type="button"
                      (click)="go(link.path)"
                      (mouseenter)="active.set(link.path)"
                      [attr.data-palette-active]="active() === link.path ? 'true' : null"
                      class="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors duration-150"
                      [class.bg-ember-tint]="active() === link.path"
                      [class.text-ember-deep]="active() === link.path"
                      [class.text-ink-soft]="active() !== link.path"
                    >
                      <span class="min-w-0 flex-1 truncate text-sm font-medium">{{
                        link.label
                      }}</span>
                      <span
                        class="hidden shrink-0 font-mono text-[10px] text-ink-faint sm:inline"
                        >{{ link.path }}</span
                      >
                      <svg
                        viewBox="0 0 16 16"
                        class="size-3.5 shrink-0"
                        [class.opacity-100]="active() === link.path"
                        [class.opacity-0]="active() !== link.path"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="1.8"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M3 8h9M8.5 4.5 12 8l-3.5 3.5" />
                      </svg>
                    </button>
                  </li>
                }
              </ul>
            </div>
          } @empty {
            <p class="px-3 py-10 text-center text-sm text-ink-mute">
              没有找到匹配「{{ query() }}」的文档
            </p>
          }
        </div>
        <div
          class="flex items-center justify-between border-t border-line-warm bg-paper/60 px-4 py-2 font-mono text-[10px] text-ink-faint"
        >
          <span>↑↓ 选择 · ↵ 打开</span>
          <span class="tabular-nums">{{ total() }} 个结果</span>
        </div>
      </div>
    </div>
  `,
})
export class CommandPalette implements OnDestroy {
  readonly closed = output<void>();

  private readonly router = inject(Router);
  private readonly input = viewChild<ElementRef<HTMLInputElement>>('queryInput');
  private readonly previousOverflow = document.body.style.overflow;

  protected readonly query = signal('');
  protected readonly active = signal('');

  protected readonly filtered = computed<PaletteGroup[]>(() => {
    const q = this.query().trim().toLowerCase();
    const groups = [QUICK, ...NAV];
    if (!q) return groups;
    return groups
      .map((group) => ({
        title: group.title,
        links: group.links.filter(
          (link) =>
            link.label.toLowerCase().includes(q) ||
            group.title.toLowerCase().includes(q) ||
            link.path.toLowerCase().includes(q),
        ),
      }))
      .filter((group) => group.links.length > 0);
  });

  private readonly flat = computed<DocLink[]>(() =>
    this.filtered().flatMap((group) => group.links),
  );

  protected readonly total = computed(() => this.flat().length);

  constructor() {
    document.body.style.overflow = 'hidden';
    afterNextRender(() => {
      this.active.set(this.flat()[0]?.path ?? '');
      this.input()?.nativeElement.focus();
    });
  }

  ngOnDestroy(): void {
    document.body.style.overflow = this.previousOverflow;
  }

  protected onInput(event: Event): void {
    this.query.set((event.target as HTMLInputElement).value);
    this.active.set(this.flat()[0]?.path ?? '');
  }

  protected onKeydown(event: KeyboardEvent): void {
    const items = this.flat();
    if (
      event.key === 'Escape' ||
      ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k')
    ) {
      event.preventDefault();
      event.stopPropagation();
      this.close();
      return;
    }
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      if (!items.length) return;
      event.preventDefault();
      const current = items.findIndex((item) => item.path === this.active());
      const delta = event.key === 'ArrowDown' ? 1 : -1;
      const next = (current + delta + items.length) % items.length;
      this.active.set(items[next].path);
      this.scrollActiveIntoView();
      return;
    }
    if (event.key === 'Enter') {
      const target = items.find((item) => item.path === this.active()) ?? items[0];
      if (target) {
        event.preventDefault();
        this.go(target.path);
      }
    }
  }

  protected go(path: string): void {
    this.closed.emit();
    void this.router.navigateByUrl(path);
  }

  protected close(): void {
    this.closed.emit();
  }

  private scrollActiveIntoView(): void {
    requestAnimationFrame(() => {
      const el = document.querySelector<HTMLElement>('[data-palette-active="true"]');
      el?.scrollIntoView({ block: 'nearest' });
    });
  }
}
