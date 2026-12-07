interface ProjectArchitecture {
  light: string
  dark: string
  interactive: string
  width: number
  height: number
  alt: string
}

interface ProjectEntry {
  slug: string
  createdAt: string
  title: string
  category: string
  label: string
  path: string
  text: string
  github: string
  stack: string
  nodes: [string, string, string]
  architecture: ProjectArchitecture
}

const projectEntries: ProjectEntry[] = [
  {
    slug: 'xiaoba',
    createdAt: '2026-05-05',
    title: 'XIAOBA',
    category: 'Personal Agent',
    label: 'PERSONAL AGENT',
    path: '/blog/xiaoba-cli-agent-os',
    text: '有记忆、会跟进、能做事的开源 Personal Agent。通过 CLI、飞书、微信或桌面持续对话，由 Jev Router 并行路由与异步 Subagent 接手代码、浏览器、桌面与文档工作，并经夜间离线演化闭环持续改进。',
    github: 'https://github.com/fightheyyy/XIAOBA',
    stack: 'TypeScript · Node.js · Python · Jev Router · Async SubAgents · Self-Evolution',
    nodes: ['Conversation', 'Role Agents', 'Delivery'],
    architecture: {
      light: 'assets/projects/xiaoba-architecture-light.svg',
      dark: 'assets/projects/xiaoba-architecture-dark.svg',
      interactive: 'assets/projects/xiaoba-architecture.html',
      width: 1038,
      height: 918,
      alt: 'XIAOBA (xiaobaOS) 架构：IM 与终端经会话网关进入 Main Agent 与 Jev Router 并行路由，异步派发父子隔离的 Subagent、Role/Skill 与 Tool/Driver，显式外发交付并经四层 Trace 与夜间 Test/Eval 门禁原子激活更新。',
    },
  },
  {
    slug: 'catena',
    createdAt: '2026-08-03',
    title: 'Catena',
    category: 'Agent Evolution Platform',
    label: 'AGENT EVOLUTION',
    path: '/blog/openflywheel-enterprise-agent-data-flywheel',
    text: '多租户 Agent 控制面与持续优化平台：OTel + Kafka + ClickHouse 采集聚合 Trace，PostgreSQL SKIP LOCKED 与 Fencing Token 协调多 Worker 与 OpenSandbox 生成候选，经 Harbor 独立对照评测后人工采纳或回滚。',
    github: 'https://github.com/fightheyyy/CATENA',
    stack: 'Go · PostgreSQL SKIP LOCKED · Kafka · ClickHouse · OTel · OpenSandbox · Harbor',
    nodes: ['Edge', 'Runtime', 'Cloud'],
    architecture: {
      light: 'assets/projects/catena-architecture-light.svg',
      dark: 'assets/projects/catena-architecture-dark.svg',
      interactive: 'assets/projects/catena-architecture.html',
      width: 1242,
      height: 898,
      alt: 'Catena (OpenFlywheel) 架构：业务 Agent 经 OTel Collector、Kafka 与 ClickHouse 摄取聚合 Trace，Go 多租户控制面配合 PostgreSQL SKIP LOCKED、Lease 与 Fencing Token 调度 Brain Worker 与 OpenSandbox，经 Harbor 独立对照评测与人工 Adopt 闭环交付。',
    },
  },
  {
    slug: 'gauzmem',
    createdAt: '2025-11-05',
    title: 'GauzMem',
    category: 'Long-term Memory',
    label: 'LONG-TERM MEMORY',
    path: '/blog/gauzmem-three-path-memory',
    text: '基于知识图谱与混合检索的长期记忆系统：MySQL 持久化原文真源，异步抽取 Facts/Topics 双层图与向量投影，通过语义种子、Neo4j 多跳关系与 MySQL 时序窗口三路召回，输出可溯源的 Recall Bundle。',
    github: 'https://github.com/fightheyyy/gauzmem',
    stack: 'MySQL · Qdrant · Neo4j · 3-Path Hybrid Recall · Memory Metabolism',
    nodes: ['Retrieve', 'Source', 'Context'],
    architecture: {
      light: 'assets/projects/gauzmem-architecture-light.svg',
      dark: 'assets/projects/gauzmem-architecture-dark.svg',
      interactive: 'assets/projects/gauzmem-architecture.html',
      width: 1134,
      height: 734,
      alt: 'GauzMem 架构：MySQL 作为唯一真源同步保存原文 Chunk，后台异步抽取 Facts/Topics 与记忆代谢并投影至 Qdrant 和 Neo4j；查询经语义种子、Neo4j 1–3 跳图遍历与 MySQL 时序窗口三路召回合并为可追溯 Recall Bundle。',
    },
  },
  {
    slug: 'barena',
    createdAt: '2026-07-09',
    title: 'Barena',
    category: 'Agentic Eval',
    label: 'RELEASE ENGINEERING',
    path: '/blog/barena-agent-release-ci',
    text: '让 Agent 的每次变更都带着旧版本一起接受评测。在隔离工作区执行 Baseline 与 Candidate 成对实验，分离 OTLP 行为证据与 Artifact Verifier 确定性产物校验，按严格准入输出 cleared / held / rejected 门禁判定。',
    github: 'https://github.com/fightheyyy/barena',
    stack: 'Agentic Eval · OTLP Trace · Artifact Verifier · Paired Release CI',
    nodes: ['Change', 'Evaluate', 'Release'],
    architecture: {
      light: 'assets/projects/barena-architecture-light.svg',
      dark: 'assets/projects/barena-architecture-dark.svg',
      interactive: 'assets/projects/barena-architecture.html',
      width: 1176,
      height: 764,
      alt: 'Barena 架构：Explore、Replay 与 Compare 入口通过 Runtime Adapter 在隔离工作区执行 Baseline 与 Candidate 成对实验，分别收集 OTLP Trace 与 Artifact Verifier 确定性产物证据，经严格匹配配对进入 cleared / held / rejected 发布门禁。',
    },
  },
  {
    slug: 'vibe-writing',
    createdAt: '2025-07-11',
    title: 'Vibe Writing Platform',
    category: 'Multi-agent Writing',
    label: 'WRITING WITH AGENTS',
    path: '',
    text: '基于 Spring Boot 与 FastAPI 分层构建的企业长文档多 Agent 写作平台：单篇报告最多支持 12 章经 RocketMQ 并行生成，消费线程同步执行 Redisson 章节锁、MySQL 条件更新与 FastAPI 调用后再 ACK，Redis 缓存进度并推 SSE，结合混合 RAG 溯源与类 Cursor Diff 后编辑。',
    github: 'https://github.com/buildsense-ai/GauzDocument-Agent',
    stack: 'Spring Boot · FastAPI · RocketMQ · Redisson · MySQL · Redis SSE · ES + Qdrant',
    nodes: ['Sources', 'Agents', 'Document'],
    architecture: {
      light: 'assets/projects/vibe-writing-architecture-light.svg',
      dark: 'assets/projects/vibe-writing-architecture-dark.svg',
      interactive: 'assets/projects/vibe-writing-architecture.html',
      width: 1565,
      height: 926,
      alt: 'Vibe Writing Platform 逻辑架构：Monaco Editor 前端经 Spring Boot 编排服务接入，MySQL 为两级状态机与 run_version 唯一真源，RocketMQ 按 Topic 隔离章节/解析/审校任务（单篇最多 12 章并行），Spring Boot 消费服务同步持 Redisson 章节锁并调无状态 FastAPI 执行层，条件落库后刷新 Redis 进度缓存与 Pub/Sub 推送 SSE，写作端集成 MinerU、MinIO、ES BM25 与 Qdrant 混合 RAG 溯源。',
    },
  },
]

// Chronological order, oldest first (VW -> GauzMem -> XIAOBA -> Barena -> Catena). All project views share this order.
export const projects = projectEntries
  .sort((a, b) => a.createdAt.localeCompare(b.createdAt))
  .map((project, index) => ({
    ...project,
    label: `${String(index + 1).padStart(2, '0')} / ${project.label}`,
  }))

export function findProjectBySlug(slug: string) {
  return projects.find((project) => project.slug === slug)
}
