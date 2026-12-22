import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', loadComponent: () => import('./landing/landing').then((m) => m.Landing) },
  {
    path: 'docs',
    loadComponent: () => import('./docs/docs-layout').then((m) => m.DocsLayout),
    children: [
      {
        path: '',
        title: '简介',
        loadComponent: () => import('./docs/pages/intro').then((m) => m.IntroPage),
      },
      {
        path: 'when-to-use',
        title: '何时使用 A2UI',
        loadComponent: () => import('./docs/pages/when-to-use').then((m) => m.WhenToUsePage),
      },
      {
        path: 'quickstart',
        title: '快速开始',
        loadComponent: () => import('./docs/pages/quickstart').then((m) => m.QuickstartPage),
      },
      {
        path: 'walkthrough',
        title: '分步详解',
        loadComponent: () => import('./docs/pages/walkthrough').then((m) => m.WalkthroughPage),
      },
      {
        path: 'decision-models-quickstart',
        title: '决策模型快速开始',
        loadComponent: () =>
          import('./docs/pages/decision-models-quickstart').then(
            (m) => m.DecisionModelsQuickstartPage,
          ),
      },
      {
        path: 'concepts',
        title: '核心概念',
        loadComponent: () => import('./docs/pages/concepts').then((m) => m.ConceptsPage),
      },
      {
        path: 'messages',
        title: '消息参考',
        loadComponent: () => import('./docs/pages/messages').then((m) => m.MessagesPage),
      },
      {
        path: 'catalogs',
        title: '目录',
        loadComponent: () => import('./docs/pages/catalogs').then((m) => m.CatalogsPage),
      },
      {
        path: 'data-binding',
        title: '数据模型与绑定',
        loadComponent: () => import('./docs/pages/data-binding').then((m) => m.DataBindingPage),
      },
      {
        path: 'actions',
        title: '动作、事件与函数',
        loadComponent: () => import('./docs/pages/actions').then((m) => m.ActionsPage),
      },
      {
        path: 'inference',
        title: '推理格式',
        loadComponent: () => import('./docs/pages/inference').then((m) => m.InferencePage),
      },
      {
        path: 'sdks',
        title: 'SDK 一览',
        loadComponent: () => import('./docs/pages/sdks').then((m) => m.SdksPage),
      },
      {
        path: 'glossary',
        title: '术语表',
        loadComponent: () => import('./docs/pages/glossary').then((m) => m.GlossaryPage),
      },
      {
        path: 'renderers',
        title: '客户端集成',
        loadComponent: () => import('./docs/pages/renderers').then((m) => m.RenderersPage),
      },
      {
        path: 'agent-sdk',
        title: 'Agent 集成',
        loadComponent: () => import('./docs/pages/agent-sdk').then((m) => m.AgentSdkPage),
      },
      {
        path: 'extending-agent-sdk',
        title: '扩展 Agent SDK',
        loadComponent: () =>
          import('./docs/pages/extending-agent-sdk').then((m) => m.ExtendingAgentSdkPage),
      },
      {
        path: 'decision-models',
        title: '使用决策模型',
        loadComponent: () =>
          import('./docs/pages/decision-models').then((m) => m.DecisionModelsPage),
      },
      {
        path: 'define-catalog',
        title: '定义目录',
        loadComponent: () => import('./docs/pages/define-catalog').then((m) => m.DefineCatalogPage),
      },
      {
        path: 'macros',
        title: '使用宏',
        loadComponent: () => import('./docs/pages/macros').then((m) => m.MacrosPage),
      },
      {
        path: 'mcp',
        title: 'MCP 集成总览',
        loadComponent: () => import('./docs/pages/mcp').then((m) => m.McpPage),
      },
      {
        path: 'mcp-tools',
        title: '调用 MCP 工具',
        loadComponent: () => import('./docs/pages/mcp-tools').then((m) => m.McpToolsPage),
      },
      {
        path: 'mcp-layouts',
        title: '提供 A2UI 布局',
        loadComponent: () => import('./docs/pages/mcp-layouts').then((m) => m.McpLayoutsPage),
      },
      {
        path: 'mcp-apps',
        title: '嵌入 MCP Apps',
        loadComponent: () => import('./docs/pages/mcp-apps').then((m) => m.McpAppsPage),
      },
      {
        path: 'mcp-render',
        title: '在 MCP App 中渲染',
        loadComponent: () => import('./docs/pages/mcp-render').then((m) => m.McpRenderPage),
      },
      {
        path: 'universal',
        title: '通用 Web 组件',
        loadComponent: () => import('./docs/pages/universal').then((m) => m.UniversalPage),
      },
      {
        path: 'security',
        title: '安全模型',
        loadComponent: () => import('./docs/pages/security').then((m) => m.SecurityPage),
      },
      {
        path: 'built-with',
        title: 'Built with A2UI',
        loadComponent: () => import('./docs/pages/built-with').then((m) => m.BuiltWithPage),
      },
      {
        path: 'roadmap',
        title: '路线图',
        loadComponent: () => import('./docs/pages/roadmap').then((m) => m.RoadmapPage),
      },
      {
        path: 'ecosystem',
        title: '社区项目',
        loadComponent: () => import('./docs/pages/ecosystem').then((m) => m.EcosystemPage),
      },
      {
        path: 'extensions',
        title: 'Agent SDK 扩展',
        loadComponent: () => import('./docs/pages/extensions').then((m) => m.ExtensionsPage),
      },
      {
        path: 'get-help',
        title: '获取帮助',
        loadComponent: () => import('./docs/pages/get-help').then((m) => m.GetHelpPage),
      },
      {
        path: 'spec-v1-protocol',
        title: '协议规范（v1.0）',
        loadComponent: () =>
          import('./docs/pages/spec-v1-protocol').then((m) => m.SpecV1ProtocolPage),
      },
      {
        path: 'spec-v1-schemas',
        title: 'JSON Schema（v1.0）',
        loadComponent: () =>
          import('./docs/pages/spec-v1-schemas').then((m) => m.SpecV1SchemasPage),
      },
      {
        path: 'spec-v1-catalog',
        title: '基础目录指南（v1.0）',
        loadComponent: () =>
          import('./docs/pages/spec-v1-catalog').then((m) => m.SpecV1CatalogPage),
      },
      {
        path: 'spec-v1-a2a',
        title: 'A2A 扩展（v1.0）',
        loadComponent: () => import('./docs/pages/spec-v1-a2a').then((m) => m.SpecV1A2aPage),
      },
      {
        path: 'spec-v1-mcp',
        title: 'MCP 扩展（v1.0）',
        loadComponent: () => import('./docs/pages/spec-v1-mcp').then((m) => m.SpecV1McpPage),
      },
      {
        path: 'spec-v1-evolution',
        title: '演进指南（v1.0）',
        loadComponent: () =>
          import('./docs/pages/spec-v1-evolution').then((m) => m.SpecV1EvolutionPage),
      },
      {
        path: 'spec-v091-protocol',
        title: '协议规范（v0.9.1）',
        loadComponent: () =>
          import('./docs/pages/spec-v091-protocol').then((m) => m.SpecV091ProtocolPage),
      },
      {
        path: 'spec-v091-schemas',
        title: 'JSON Schema（v0.9.1）',
        loadComponent: () =>
          import('./docs/pages/spec-v091-schemas').then((m) => m.SpecV091SchemasPage),
      },
      {
        path: 'spec-v091-catalog',
        title: '基础目录指南（v0.9.1）',
        loadComponent: () =>
          import('./docs/pages/spec-v091-catalog').then((m) => m.SpecV091CatalogPage),
      },
      {
        path: 'spec-v091-a2a',
        title: 'A2A 扩展（v0.9.1）',
        loadComponent: () => import('./docs/pages/spec-v091-a2a').then((m) => m.SpecV091A2aPage),
      },
      {
        path: 'spec-v091-evolution',
        title: '演进指南（v0.9.1）',
        loadComponent: () =>
          import('./docs/pages/spec-v091-evolution').then((m) => m.SpecV091EvolutionPage),
      },
    ],
  },
  {
    path: 'playground',
    title: 'Playground',
    loadComponent: () => import('./docs/playground-page').then((m) => m.PlaygroundPage),
  },
  {
    path: '**',
    title: '页面未找到',
    loadComponent: () => import('./not-found').then((m) => m.NotFoundPage),
  },
];
