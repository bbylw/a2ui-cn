import {
  Component,
  ElementRef,
  OnDestroy,
  computed,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { filter, map } from 'rxjs';
import { DocEnhanceDirective } from '../shared/doc-enhance.directive';
import { FLAT, NAV } from './docs-nav';

@Component({
  selector: 'app-docs-layout',
  imports: [RouterOutlet, RouterLink, RouterLinkActive, DocEnhanceDirective],
  template: `
    <div class="relative min-h-screen bg-canvas">
      <div
        class="paper-grid pointer-events-none absolute inset-x-0 top-0 h-[28rem]"
        aria-hidden="true"
      ></div>
      <div class="relative mx-auto max-w-[86rem] px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
        <!-- 窄屏:分组目录抽屉 -->
        <nav class="mb-6 lg:hidden" aria-label="文档导航">
          <button
            type="button"
            (click)="menuOpen.set(!menuOpen())"
            [attr.aria-expanded]="menuOpen()"
            aria-controls="doc-menu"
            class="flex w-full items-center gap-3 rounded-2xl border border-line-warm bg-white px-4 py-3 text-left shadow-card transition-colors duration-300 hover:border-ember/35"
          >
            <span
              class="flex size-9 shrink-0 items-center justify-center rounded-xl bg-ember-tint text-ember-deep"
              aria-hidden="true"
            >
              <svg
                viewBox="0 0 24 24"
                class="size-4"
                fill="none"
                stroke="currentColor"
                stroke-width="1.8"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5v-15z" />
                <path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5" />
              </svg>
            </span>
            <span class="min-w-0 flex-1">
              <span class="block font-mono text-[10px] tracking-[0.14em] text-ink-mute"
                >文档目录 · {{ current().group }}</span
              >
              <span class="mt-0.5 block truncate font-display text-sm font-bold text-ink">{{
                current().label
              }}</span>
            </span>
            <span class="shrink-0 font-mono text-[10px] text-ink-mute">{{ flat.length }} 篇</span>
            <svg
              viewBox="0 0 24 24"
              class="h-4 w-4 shrink-0 text-ink-mute transition-transform duration-200"
              [class.rotate-180]="menuOpen()"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path d="m6 9 6 6 6-6" />
            </svg>
          </button>

          @if (menuOpen()) {
            <div
              id="doc-menu"
              class="doc-menu quiet-scroll mt-2 max-h-[68dvh] overflow-y-auto rounded-2xl border border-line-warm bg-white p-3.5 shadow-lift"
            >
              <div class="relative mb-3">
                <svg
                  viewBox="0 0 20 20"
                  class="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-ink-faint"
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
                  type="search"
                  [value]="searchQuery()"
                  (input)="onSearch($event)"
                  placeholder="筛选文档标题…"
                  aria-label="筛选文档标题"
                  class="w-full rounded-xl border border-line-warm bg-canvas/70 py-2 pr-8 pl-8 text-xs text-ink placeholder:text-ink-faint focus:border-ember/50 focus:bg-white focus:outline-none"
                />
                @if (searchQuery()) {
                  <button
                    type="button"
                    (click)="clearSearch()"
                    aria-label="清空筛选"
                    class="absolute top-1/2 right-2 -translate-y-1/2 rounded px-1.5 py-0.5 font-mono text-xs text-ink-mute hover:text-ink"
                  >
                    ×
                  </button>
                }
              </div>
              @if (toc().length > 1) {
                <div class="mb-3 overflow-hidden rounded-xl border border-line-warm bg-canvas/60">
                  <button
                    type="button"
                    (click)="mobileTocOpen.set(!mobileTocOpen())"
                    [attr.aria-expanded]="mobileTocOpen()"
                    aria-controls="mobile-toc-list"
                    class="flex w-full cursor-pointer items-center justify-between gap-2 px-3 py-2.5 font-mono text-[11px] font-semibold tracking-wider text-ink-mute"
                  >
                    <span>本页目录</span>
                    <span class="flex items-center gap-2">
                      <span class="tabular-nums text-ink-faint">{{ toc().length }}</span>
                      <svg
                        viewBox="0 0 24 24"
                        class="h-3.5 w-3.5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
                        [class.rotate-180]="mobileTocOpen()"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        aria-hidden="true"
                      >
                        <path d="m6 9 6 6 6-6" />
                      </svg>
                    </span>
                  </button>
                  @if (mobileTocOpen()) {
                    <ul id="mobile-toc-list" class="border-t border-line-warm px-1.5 pt-1 pb-1.5">
                      @for (item of toc(); track item.id) {
                        <li>
                          <a
                            [href]="tocHref(item.id)"
                            (click)="jumpFromMenu($event, item.id)"
                            class="doc-menu-link"
                            [class.pl-5]="item.level === 3"
                            [class.text-xs]="item.level === 3"
                            [class.is-active]="activeId() === item.id"
                            >{{ item.text }}</a
                          >
                        </li>
                      }
                    </ul>
                  }
                </div>
              }
              @for (group of filteredNav(); track group.title) {
                <div class="mb-3.5 last:mb-0">
                  <p
                    class="mb-1 flex items-baseline gap-2 px-1 font-mono text-[10px] font-semibold tracking-[0.14em] text-ink-mute uppercase"
                  >
                    {{ group.title }}
                    <span class="tabular-nums text-ink-faint/70">{{ group.links.length }}</span>
                  </p>
                  <ul class="grid grid-cols-2 gap-x-1">
                    @for (link of group.links; track link.path) {
                      <li>
                        <a
                          [routerLink]="link.path"
                          routerLinkActive="is-active"
                          ariaCurrentWhenActive="page"
                          [routerLinkActiveOptions]="{ exact: link.path === '/docs' }"
                          (click)="menuOpen.set(false)"
                          class="doc-menu-link"
                          >{{ link.label }}</a
                        >
                      </li>
                    }
                  </ul>
                </div>
              } @empty {
                <p class="py-4 text-center font-mono text-xs text-ink-mute">未找到匹配的文档章节</p>
              }
              <a
                routerLink="/playground"
                (click)="menuOpen.set(false)"
                class="mt-1 flex items-center justify-between rounded-xl bg-ink-950 px-3.5 py-3 text-sm font-semibold text-white"
              >
                <span class="flex items-center gap-2">
                  <span class="inline-block size-1.5 rounded-full bg-jade animate-live"></span>
                  Playground
                </span>
                <span class="font-mono text-[11px] font-normal text-white/50">双渲染器</span>
              </a>
            </div>
          }
        </nav>

        <div
          class="grid gap-8 lg:grid-cols-[248px_minmax(0,1fr)] xl:grid-cols-[248px_minmax(0,1fr)_216px] xl:gap-10"
        >
          <aside class="hidden lg:block">
            <div class="sticky top-24">
              <div class="flex items-center justify-between pb-3">
                <span class="font-display text-sm font-bold text-ink">文档</span>
                <span
                  class="rounded-full border border-line-warm bg-white/70 px-2 py-0.5 font-mono text-[10px] tabular-nums text-ink-mute"
                  >{{ flat.length }} 篇</span
                >
              </div>
              <div class="relative">
                <svg
                  viewBox="0 0 20 20"
                  class="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-ink-faint"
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
                  #searchInput
                  type="search"
                  [value]="searchQuery()"
                  (input)="onSearch($event)"
                  (keydown.escape)="onSearchEscape($event)"
                  placeholder="筛选文档标题…"
                  aria-label="筛选文档标题（按 / 聚焦）"
                  class="w-full rounded-xl border border-line-warm bg-white/80 py-2 pr-8 pl-8 text-xs text-ink shadow-2xs placeholder:text-ink-faint transition-colors focus:border-ember/50 focus:bg-white focus:outline-none"
                />
                @if (searchQuery()) {
                  <button
                    type="button"
                    (click)="clearSearch()"
                    aria-label="清空筛选"
                    class="absolute top-1/2 right-2 -translate-y-1/2 rounded px-1.5 py-0.5 font-mono text-xs text-ink-mute hover:text-ink"
                  >
                    ×
                  </button>
                } @else {
                  <kbd
                    aria-hidden="true"
                    class="pointer-events-none absolute top-1/2 right-2 -translate-y-1/2 rounded-md border border-line-warm bg-canvas px-1.5 py-0.5 font-mono text-[10px] leading-none text-ink-faint"
                    >/</kbd
                  >
                }
              </div>
              <div
                #sideNav
                class="quiet-scroll scroll-fade-y -ml-1 mt-4 max-h-[calc(100dvh-13rem)] overflow-y-auto pt-1 pr-2 pb-4 pl-1"
              >
                @for (group of filteredNav(); track group.title) {
                  <p
                    class="mt-5 mb-1.5 flex items-center gap-2 font-mono text-[10px] font-semibold tracking-[0.14em] text-ink-mute uppercase first:mt-0"
                  >
                    <span>{{ group.title }}</span>
                    <span class="h-px flex-1 bg-line-warm" aria-hidden="true"></span>
                    <span class="tabular-nums text-[10px] font-normal text-ink-faint">{{
                      group.links.length
                    }}</span>
                  </p>
                  <ul class="doc-nav-group">
                    @for (link of group.links; track link.path) {
                      <li>
                        <a
                          [routerLink]="link.path"
                          routerLinkActive="is-active"
                          ariaCurrentWhenActive="page"
                          [routerLinkActiveOptions]="{ exact: link.path === '/docs' }"
                          class="doc-nav-link"
                          >{{ link.label }}</a
                        >
                      </li>
                    }
                  </ul>
                } @empty {
                  <p class="py-6 text-center font-mono text-xs text-ink-mute">
                    未找到匹配的文档章节
                  </p>
                }
                <a
                  routerLink="/playground"
                  class="group mt-7 block rounded-2xl border border-white/10 bg-ink-950 p-4 text-white shadow-panel transition-all duration-300 hover:-translate-y-0.5 hover:border-ember/40"
                >
                  <span class="flex items-center gap-2 font-display text-sm font-bold">
                    <span class="inline-block size-1.5 rounded-full bg-jade animate-live"></span>
                    Playground
                    <svg
                      viewBox="0 0 16 16"
                      class="ml-auto size-3.5 text-white/35 transition-all duration-300 group-hover:translate-x-0.5 group-hover:text-ember-glow"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.8"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M3 8h9M8.5 4.5 12 8l-3.5 3.5" />
                    </svg>
                  </span>
                  <span class="mt-1.5 block text-xs leading-relaxed text-white/50"
                    >逐条播放协议消息，同时驱动 Angular 与 React。</span
                  >
                </a>
              </div>
            </div>
          </aside>

          <article
            #contentHost
            class="relative min-w-0 overflow-hidden rounded-[1.75rem] border border-line-warm/80 bg-white px-5 py-7 shadow-card sm:px-9 sm:py-10 lg:px-12 lg:py-12"
            appDocEnhance
          >
            <div
              class="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-ember/50 to-transparent"
              aria-hidden="true"
            ></div>
            <router-outlet />

            <nav
              class="mt-12 grid gap-3 border-t border-line-warm pt-6 sm:grid-cols-2"
              aria-label="上一节 / 下一节"
            >
              @if (prev(); as p) {
                <a [routerLink]="p.path" class="doc-pager group">
                  <span
                    class="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.14em] text-ink-mute uppercase"
                  >
                    <svg
                      viewBox="0 0 16 16"
                      class="size-3 transition-transform duration-300 group-hover:-translate-x-0.5"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.8"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M13 8H4M7.5 4.5 4 8l3.5 3.5" />
                    </svg>
                    <span>上一节</span>
                  </span>
                  <span
                    class="font-display text-sm leading-snug font-bold text-ink transition-colors duration-300 group-hover:text-ember-deep"
                    >{{ p.label }}</span
                  >
                </a>
              } @else {
                <span class="hidden sm:block"></span>
              }
              @if (next(); as n) {
                <a [routerLink]="n.path" class="doc-pager group sm:items-end sm:text-right">
                  <span
                    class="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.14em] text-ink-mute uppercase"
                  >
                    <span>下一节</span>
                    <svg
                      viewBox="0 0 16 16"
                      class="size-3 transition-transform duration-300 group-hover:translate-x-0.5"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.8"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M3 8h9M8.5 4.5 12 8l-3.5 3.5" />
                    </svg>
                  </span>
                  <span
                    class="font-display text-sm leading-snug font-bold text-ink transition-colors duration-300 group-hover:text-ember-deep"
                    >{{ n.label }}</span
                  >
                </a>
              }
            </nav>
          </article>

          <aside class="hidden xl:block">
            @if (toc().length > 1) {
              <div class="sticky top-24">
                <div class="flex items-center justify-between pb-2">
                  <span
                    class="font-mono text-[10px] font-semibold tracking-[0.14em] text-ink-mute uppercase"
                    >本页目录</span
                  >
                  <span class="font-mono text-[10px] tabular-nums text-ink-faint">{{
                    toc().length
                  }}</span>
                </div>
                <div
                  class="mb-3 h-0.5 overflow-hidden rounded-full bg-line-warm"
                  aria-hidden="true"
                >
                  <div
                    class="h-full rounded-full bg-gradient-to-r from-ember to-saffron transition-[width] duration-150"
                    [style.width.%]="readPct()"
                  ></div>
                </div>
                <nav
                  class="quiet-scroll -ml-1 max-h-[calc(100dvh-14rem)] overflow-y-auto pt-1 pr-1 pl-1"
                  aria-label="本页目录"
                >
                  <ul class="doc-toc-group">
                    @for (item of toc(); track item.id) {
                      <li>
                        <a
                          [href]="tocHref(item.id)"
                          (click)="jump($event, item.id)"
                          [attr.aria-current]="activeId() === item.id ? 'location' : null"
                          class="doc-toc-link"
                          [class.is-sub]="item.level === 3"
                          [class.is-active]="activeId() === item.id"
                          >{{ item.text }}</a
                        >
                      </li>
                    }
                  </ul>
                </nav>
                <button
                  type="button"
                  (click)="toTop()"
                  class="pressable mt-4 inline-flex items-center gap-1.5 rounded-full border border-line-warm bg-white/70 px-3 py-1.5 font-mono text-[11px] text-ink-mute transition-colors duration-300 hover:border-ember/40 hover:text-ember-deep"
                >
                  <svg
                    viewBox="0 0 16 16"
                    class="size-3"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.8"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M8 13V3M4 7l4-4 4 4" />
                  </svg>
                  <span>回到顶部</span>
                </button>
              </div>
            }
          </aside>
        </div>
      </div>
    </div>
  `,
  styles: `
    .doc-pager {
      display: flex;
      flex-direction: column;
      gap: 0.35rem;
      border: 1px solid var(--color-line-warm);
      border-radius: 1rem;
      background: var(--color-canvas);
      padding: 0.95rem 1.1rem 1rem;
      transition:
        border-color 0.3s cubic-bezier(0.22, 1, 0.36, 1),
        background-color 0.3s cubic-bezier(0.22, 1, 0.36, 1),
        box-shadow 0.3s cubic-bezier(0.22, 1, 0.36, 1),
        transform 0.3s cubic-bezier(0.22, 1, 0.36, 1);
    }
    .doc-pager:hover {
      border-color: rgb(233 79 43 / 0.4);
      background: #ffffff;
      box-shadow: var(--shadow-lift);
      transform: translateY(-2px);
    }
  `,
})
export class DocsLayout implements OnDestroy {
  private readonly router = inject(Router);
  protected readonly nav = NAV;
  protected readonly flat = FLAT;
  protected readonly menuOpen = signal(false);
  protected readonly mobileTocOpen = signal(false);
  protected readonly searchQuery = signal('');

  protected readonly filteredNav = computed(() => {
    const q = this.searchQuery().trim().toLowerCase();
    if (!q) return NAV;
    return NAV.map((group) => ({
      title: group.title,
      links: group.links.filter(
        (link) =>
          link.label.toLowerCase().includes(q) ||
          group.title.toLowerCase().includes(q) ||
          link.path.toLowerCase().includes(q),
      ),
    })).filter((group) => group.links.length > 0);
  });

  private readonly sideNav = viewChild<ElementRef<HTMLElement>>('sideNav');
  private readonly contentHost = viewChild<ElementRef<HTMLElement>>('contentHost');
  private readonly searchInput = viewChild<ElementRef<HTMLInputElement>>('searchInput');

  protected readonly toc = signal<{ id: string; text: string; level: 2 | 3 }[]>([]);
  protected readonly activeId = signal('');
  protected readonly readPct = signal(0);

  private lastPath = '';
  private ticking = false;
  private contentObserver: MutationObserver | null = null;
  private readonly onKeydown = (e: KeyboardEvent) => {
    if (e.key !== '/' || e.ctrlKey || e.metaKey || e.altKey) return;
    const target = e.target as HTMLElement | null;
    if (
      target &&
      (target.tagName === 'INPUT' ||
        target.tagName === 'TEXTAREA' ||
        target.tagName === 'SELECT' ||
        target.isContentEditable)
    ) {
      return;
    }
    const input = this.searchInput()?.nativeElement;
    if (!input || input.offsetParent === null) return;
    e.preventDefault();
    input.focus();
    input.select();
  };
  private readonly onScroll = () => {
    if (this.ticking) return;
    this.ticking = true;
    requestAnimationFrame(() => {
      this.ticking = false;
      this.spy();
    });
  };
  private readonly sub = this.router.events
    .pipe(filter((event) => event instanceof NavigationEnd))
    .subscribe(() => setTimeout(() => this.afterNav()));

  constructor() {
    window.addEventListener('scroll', this.onScroll, { passive: true });
    window.addEventListener('keydown', this.onKeydown);
    setTimeout(() => {
      this.afterNav();
      this.observeContent();
    });
  }

  ngOnDestroy(): void {
    this.sub.unsubscribe();
    this.contentObserver?.disconnect();
    window.removeEventListener('scroll', this.onScroll);
    window.removeEventListener('keydown', this.onKeydown);
  }

  private observeContent(): void {
    const host = this.contentHost()?.nativeElement;
    if (!host || typeof MutationObserver === 'undefined') return;
    this.contentObserver = new MutationObserver(() => {
      this.collectToc();
      this.spy();
    });
    this.contentObserver.observe(host, { childList: true, subtree: true });
  }

  protected onSearch(event: Event): void {
    this.searchQuery.set((event.target as HTMLInputElement).value);
  }

  protected clearSearch(): void {
    this.searchQuery.set('');
  }

  protected onSearchEscape(event: Event): void {
    if (this.searchQuery()) {
      event.stopPropagation();
      this.searchQuery.set('');
      return;
    }
    (event.target as HTMLInputElement).blur();
  }

  private readonly url = toSignal(
    this.router.events.pipe(
      filter((event) => event instanceof NavigationEnd),
      map(() => this.router.url),
    ),
    { initialValue: this.router.url },
  );

  private readonly index = computed(() => {
    const path = this.url().split(/[?#]/)[0];
    return FLAT.findIndex((link) => link.path === path);
  });
  protected readonly prev = computed(() => (this.index() > 0 ? FLAT[this.index() - 1] : null));
  protected readonly next = computed(() =>
    this.index() >= 0 && this.index() < FLAT.length - 1 ? FLAT[this.index() + 1] : null,
  );

  /** 窄屏抽屉顶部的当前位置,取自路由而非 DOM,避免首帧空白 */
  protected readonly current = computed(() => {
    const path = this.url().split(/[?#]/)[0];
    for (const group of NAV) {
      const link = group.links.find((item) => item.path === path);
      if (link) return { group: group.title, label: link.label };
    }
    return { group: '文档', label: '文档' };
  });

  protected tocHref(id: string): string {
    return this.router.url.split(/[?#]/)[0] + '#' + id;
  }

  protected jump(event: Event, id: string): void {
    event.preventDefault();
    this.activeId.set(id);
    void this.router.navigate([], { fragment: id });
  }

  /** 窄屏抽屉里点“本页目录”：先收起抽屉，再跳到锚点 */
  protected jumpFromMenu(event: Event, id: string): void {
    this.menuOpen.set(false);
    this.jump(event, id);
  }

  protected toTop(): void {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  private afterNav(): void {
    const path = this.router.url.split(/[?#]/)[0];
    const changed = path !== this.lastPath;
    this.lastPath = path;
    this.collectToc();
    this.spy();
    this.revealActive();
    if (changed) {
      this.mobileTocOpen.set(false);
      const host = this.contentHost()?.nativeElement;
      if (host) {
        host.classList.remove('doc-enter');
        void host.offsetWidth;
        host.classList.add('doc-enter');
      }
    }
  }

  private collectToc(): void {
    const host = this.contentHost()?.nativeElement;
    if (!host) return;
    const h2Count = host.querySelectorAll('.doc-prose h2[id]').length;
    const selector = h2Count <= 10 ? '.doc-prose h2[id], .doc-prose h3[id]' : '.doc-prose h2[id]';
    const items = [...host.querySelectorAll<HTMLElement>(selector)].map((heading) => {
      const clone = heading.cloneNode(true) as HTMLElement;
      clone.querySelector('.doc-anchor')?.remove();
      return {
        id: heading.id,
        text: (clone.textContent ?? '').trim(),
        level: (heading.tagName === 'H3' ? 3 : 2) as 2 | 3,
      };
    });
    const prev = this.toc();
    if (
      prev.length === items.length &&
      prev.every(
        (p, i) => p.id === items[i].id && p.text === items[i].text && p.level === items[i].level,
      )
    ) {
      return;
    }
    this.toc.set(items);
  }

  private spy(): void {
    const items = this.toc();
    const host = this.contentHost()?.nativeElement;
    if (!host) return;
    const rect = host.getBoundingClientRect();
    const articleTop = rect.top + window.scrollY;
    const total = Math.max(1, rect.height - window.innerHeight);
    const scrolled = window.scrollY - articleTop;
    this.readPct.set(Math.min(100, Math.max(0, (scrolled / total) * 100)));
    if (!items.length) return;
    let current = items[0].id;
    for (const item of items) {
      const el = host.querySelector<HTMLElement>('#' + CSS.escape(item.id));
      if (el && el.getBoundingClientRect().top <= 96) current = item.id;
      else break;
    }
    if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) {
      current = items[items.length - 1].id;
    }
    this.activeId.set(current);
  }

  private revealActive(): void {
    const host = this.sideNav()?.nativeElement;
    const link = host?.querySelector<HTMLElement>('a[aria-current="page"]');
    if (!host || !link) return;
    const view = host.getBoundingClientRect();
    const box = link.getBoundingClientRect();
    // 已在可视范围内就不动,避免每次进页面目录都无谓跳动;越界时居中,保留同组上下文。
    if (box.top >= view.top && box.bottom <= view.bottom) return;
    host.scrollTop += box.top - view.top - (host.clientHeight - link.offsetHeight) / 2;
  }
}
