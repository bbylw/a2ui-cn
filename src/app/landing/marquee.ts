import { Component } from '@angular/core';

interface MarqueeItem {
  label: string;
  dot: string;
  strong?: boolean;
}

@Component({
  selector: 'app-marquee',
  template: `
    <section
      class="marquee relative overflow-hidden border-y border-white/8 bg-ink-950 py-4 text-white"
      aria-label="A2UI 特性一览"
    >
      <div class="marquee-track flex w-max items-center">
        @for (pass of [0, 1]; track pass) {
          <ul class="flex items-center" [attr.aria-hidden]="pass === 1 ? 'true' : null">
            @for (item of items; track item.label) {
              <li
                class="flex items-center gap-3 px-5 font-mono text-[11px] tracking-[0.08em] whitespace-nowrap text-white/40 sm:px-6 sm:text-xs"
              >
                <span
                  class="inline-block size-1.5 rotate-45 {{ item.dot }}"
                  aria-hidden="true"
                ></span>
                <span [class.text-white/85]="item.strong">{{ item.label }}</span>
              </li>
            }
          </ul>
        }
      </div>
      <div
        class="pointer-events-none absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-ink-950 to-transparent sm:w-32"
        aria-hidden="true"
      ></div>
      <div
        class="pointer-events-none absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-ink-950 to-transparent sm:w-32"
        aria-hidden="true"
      ></div>
    </section>
  `,
})
export class Marquee {
  protected readonly items: MarqueeItem[] = [
    { label: '目录即白名单', dot: 'bg-jade', strong: true },
    { label: 'createSurface', dot: 'bg-cobalt-bright' },
    { label: '流式渐进渲染', dot: 'bg-saffron', strong: true },
    { label: 'updateComponents', dot: 'bg-cobalt-bright' },
    { label: '原生组件', dot: 'bg-ember', strong: true },
    { label: 'React · Angular · Lit', dot: 'bg-cobalt-glow' },
    { label: '数据绑定', dot: 'bg-jade', strong: true },
    { label: 'updateDataModel', dot: 'bg-cobalt-bright' },
    { label: '交互回传', dot: 'bg-saffron', strong: true },
    { label: 'action', dot: 'bg-ember' },
    { label: '传输无关', dot: 'bg-jade', strong: true },
    { label: 'A2A · AG-UI · MCP', dot: 'bg-cobalt-glow' },
    { label: 'Apache-2.0 开源', dot: 'bg-ember', strong: true },
    { label: 'Express DSL', dot: 'bg-saffron' },
  ];
}
