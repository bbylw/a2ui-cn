import { Component, ElementRef, afterNextRender, inject, input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

/**
 * Shared page header for every docs route. The description is projected so pages
 * can keep rich inline content (links, code, emphasis) in their own templates.
 *
 * The section count and reading estimate are measured from the sibling
 * `.doc-prose` block after the first render, so they stay accurate without
 * hand-maintained metadata on 36 pages.
 */
@Component({
  selector: 'app-docs-page-header',
  imports: [RouterLink],
  template: `
    <header
      class="relative mb-9 overflow-hidden rounded-2xl border border-line-warm/80 bg-canvas/60 px-5 py-6 sm:px-7 sm:py-7"
    >
      <div
        class="paper-grid pointer-events-none absolute inset-0 opacity-70"
        aria-hidden="true"
      ></div>
      <div
        class="pointer-events-none absolute -top-16 -right-10 size-48 rounded-full bg-ember/10 blur-3xl"
        aria-hidden="true"
      ></div>
      <div class="relative">
        <div class="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
          <nav
            class="flex items-center gap-2 font-mono text-[11px] font-medium tracking-[0.12em] text-ink-mute"
            aria-label="面包屑"
          >
            <a routerLink="/docs" class="transition-colors duration-300 hover:text-ember-deep"
              >文档</a
            >
            <span class="text-line-cool" aria-hidden="true">/</span>
            <span
              class="rounded-full border border-ember/20 bg-ember-tint px-2.5 py-0.5 font-semibold text-ember-deep"
              >{{ eyebrow() }}</span
            >
          </nav>
          @if (stats(); as s) {
            <p
              class="inline-flex items-center gap-2 rounded-full border border-line-warm bg-white/80 px-3 py-1 font-mono text-[11px] tabular-nums text-ink-mute"
            >
              <span>{{ s.sections }} 节</span>
              <span class="h-3 w-px bg-line-cool" aria-hidden="true"></span>
              <span>约 {{ s.minutes }} 分钟</span>
            </p>
          }
        </div>
        <h1
          class="mt-4 text-balance font-display text-[2rem] leading-[1.15] font-bold tracking-tight text-ink sm:text-[2.5rem]"
        >
          {{ heading() }}
        </h1>
        <p class="mt-4 max-w-2xl text-pretty text-base leading-relaxed text-ink-soft">
          <ng-content />
        </p>
      </div>
    </header>
  `,
})
export class DocsPageHeader {
  readonly eyebrow = input.required<string>();
  readonly heading = input.required<string>();

  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  protected readonly stats = signal<{ sections: number; minutes: number } | null>(null);

  constructor() {
    afterNextRender(() => {
      const prose = this.host.nativeElement.parentElement?.querySelector('.doc-prose');
      if (!prose) return;
      const sections = prose.querySelectorAll('h2[id]').length;
      if (!sections) return;
      const chars = (prose.textContent ?? '').replace(/\s+/g, '').length;
      // 中文技术文档按 400 字/分钟估算,四舍五入到整分钟,最少 1 分钟。
      this.stats.set({ sections, minutes: Math.max(1, Math.round(chars / 400)) });
    });
  }
}
