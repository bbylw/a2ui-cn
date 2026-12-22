export interface DocLink {
  path: string;
  label: string;
}

export interface DocGroup {
  title: string;
  links: DocLink[];
}

export const NAV: DocGroup[] = [
  {
    title: '入门',
    links: [
      { path: '/docs', label: '简介' },
      { path: '/docs/when-to-use', label: '何时使用 A2UI' },
      { path: '/docs/quickstart', label: '快速开始' },
      { path: '/docs/walkthrough', label: '分步详解' },
      { path: '/docs/decision-models-quickstart', label: '决策模型快速开始' },
    ],
  },
  {
    title: '概念',
    links: [
      { path: '/docs/concepts', label: '核心概念' },
      { path: '/docs/messages', label: '消息参考' },
      { path: '/docs/catalogs', label: '目录' },
      { path: '/docs/data-binding', label: '数据模型与绑定' },
      { path: '/docs/actions', label: '动作、事件与函数' },
      { path: '/docs/inference', label: '推理格式' },
      { path: '/docs/sdks', label: 'SDK 一览' },
      { path: '/docs/glossary', label: '术语表' },
      { path: '/docs/security', label: '安全模型' },
    ],
  },
  {
    title: '指南',
    links: [
      { path: '/docs/renderers', label: '客户端集成' },
      { path: '/docs/agent-sdk', label: 'Agent 集成' },
      { path: '/docs/extending-agent-sdk', label: '扩展 Agent SDK' },
      { path: '/docs/decision-models', label: '使用决策模型' },
      { path: '/docs/define-catalog', label: '定义目录' },
      { path: '/docs/macros', label: '使用宏' },
      { path: '/docs/mcp', label: 'MCP 总览' },
      { path: '/docs/mcp-tools', label: '调用 MCP 工具' },
      { path: '/docs/mcp-layouts', label: '提供 A2UI 布局' },
      { path: '/docs/mcp-apps', label: '嵌入 MCP Apps' },
      { path: '/docs/mcp-render', label: '在 MCP App 中渲染' },
      { path: '/docs/universal', label: '通用 Web 组件' },
    ],
  },
  {
    title: '生态',
    links: [
      { path: '/docs/built-with', label: 'Built with A2UI' },
      { path: '/docs/roadmap', label: '路线图' },
      { path: '/docs/ecosystem', label: '社区项目' },
      { path: '/docs/extensions', label: 'Agent SDK 扩展' },
      { path: '/docs/get-help', label: '获取帮助' },
    ],
  },
  {
    title: '规范 v1.0',
    links: [
      { path: '/docs/spec-v1-protocol', label: '协议规范' },
      { path: '/docs/spec-v1-schemas', label: 'JSON Schema' },
      { path: '/docs/spec-v1-catalog', label: '基础目录指南' },
      { path: '/docs/spec-v1-a2a', label: 'A2A 扩展' },
      { path: '/docs/spec-v1-mcp', label: 'MCP 扩展' },
      { path: '/docs/spec-v1-evolution', label: '演进指南' },
    ],
  },
  {
    title: '规范 v0.9.1',
    links: [
      { path: '/docs/spec-v091-protocol', label: '协议规范' },
      { path: '/docs/spec-v091-schemas', label: 'JSON Schema' },
      { path: '/docs/spec-v091-catalog', label: '基础目录指南' },
      { path: '/docs/spec-v091-a2a', label: 'A2A 扩展' },
      { path: '/docs/spec-v091-evolution', label: '演进指南' },
    ],
  },
];

export const FLAT: DocLink[] = NAV.flatMap((group) => group.links);
