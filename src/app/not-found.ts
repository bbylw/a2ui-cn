import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-not-found',
  imports: [RouterLink],
  template: `
    <div class="relative min-h-[70vh] overflow-hidden bg-canvas">
      <div class="paper-grid absolute inset-0" aria-hidden="true"></div>
      <div
        class="pointer-events-none absolute -top-24 right-0 size-72 rounded-full bg-ember/10 blur-3xl"
        aria-hidden="true"
      ></div>
      <div class="relative mx-auto flex max-w-3xl flex-col items-start px-4 py-24 sm:px-6">
        <p
          class="inline-flex items-center gap-2.5 font-mono text-[11px] font-semibold tracking-[0.2em] text-ember-deep uppercase"
        >
          <span class="inline-block h-px w-6 bg-ember" aria-hidden="true"></span>
          404 · 页面未找到
        </p>
        <p
          class="text-gradient-ink mt-4 font-display text-[6rem] leading-none font-bold tracking-tighter sm:text-[8rem]"
          aria-hidden="true"
        >
          404
        </p>
        <h1
          class="mt-4 text-balance font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl"
        >
          没有找到这个页面
        </h1>
        <p class="mt-4 max-w-xl text-pretty leading-relaxed text-ink-soft">
          链接可能已失效，或者文档章节调整过位置。可以从文档首页重新开始，或回到站点概览。
        </p>
        <div class="mt-8 flex flex-wrap gap-3">
          <a routerLink="/docs" class="btn btn-ink">浏览文档</a>
          <a routerLink="/" class="btn btn-outline">返回首页</a>
        </div>
      </div>
    </div>
  `,
})
export class NotFoundPage {}
