/* ============================================================
   Wenhua Tang — personal website
   Vanilla JS single-page app: bilingual (EN/ZH), light/dark
   theme, scroll-spy nav, hash-routed detail views.
   ============================================================ */
(function () {
  'use strict';

  /* ---------------- content ---------------- */

  var UI = {
    en: {
      nav: { home: 'HOME', about: 'PROFILE', projects: 'PROJECTS', resume: 'RÉSUMÉ' },
      hero: {
        name1: 'WENHUA', name2: 'TANG',
        bio: 'Seeking AI Engineer, Software Developer, or Agentic AI roles. Open to remote and relocation.',
        cta1: 'EXPLORE PROJECTS', cta2: 'GET IN TOUCH', status: 'OPEN TO WORK',
        statusHint: 'Jump to contact'
      },
      about: {
        kicker: 'PROFILE',
        intro: "Hello! I'm Wenhua, a graduate student in Biostatistics & Data Science at Yale University with a B.S. in Data Science from UC San Diego. I build AI-powered products end to end, from full-stack web applications to agentic systems using Agents and RAG. I enjoy taking ideas from zero to a shipped product.",
        eduTitle: 'EDUCATION', expTitle: 'EXPERIENCE', skillsTitle: 'TECHNICAL SKILLS'
      },
      projects: { title: 'SELECTED PROJECTS', readMore: 'READ MORE' },
      detail: { back: 'BACK TO PROJECTS', overview: 'WHAT IT IS', stack: 'SYSTEM STACK', features: 'ENGINEERING HIGHLIGHTS' },
      exp: { more: 'READ MORE', back: 'BACK TO EXPERIENCE', overview: 'ROLE OVERVIEW', highlights: 'ENGINEERING HIGHLIGHTS' },
      board: { title: 'CONTACT', email: 'Email' },
      footer: { slogan: 'Connect', copied: 'COPIED ✓' },
      specs: [
        { k: 'EDU', v: 'Yale MS Biostats | UCSD BS Data Science' },
        { k: 'ROLE', v: 'AI Engineer · Software Engineer' },
        { k: 'FOCUS', v: 'Agents · RAG · Full-Stack' }
      ]
    },
    zh: {
      nav: { home: '首页', about: '简介', projects: '项目', resume: '简历' },
      hero: {
        name1: '唐', name2: '文华',
        bio: '正在寻找 AI 工程师、全栈软件开发或Agents智能体方向的全职工作机会，欢迎联系.',
        cta1: '查看项目', cta2: '联系我', status: '正在找工',
        statusHint: '查看联系方式'
      },
      about: {
        kicker: '个人简介',
        intro: 'Hello! 我是唐文华，耶鲁大学生物统计与数据科学硕士在读，本科毕业于 UCSD 数据科学专业。我专注于构建端到端的AI 产品，涵盖全栈 Web 应用以及基于 Agents 和 RAG 的AI系统开发，致力于将想法从零变成可交付的产品。欢迎联系我！',
        eduTitle: '教育背景', expTitle: '工作经历', skillsTitle: '技术技能'
      },
      projects: { title: '项目经历', readMore: '查看详情' },
      detail: { back: '返回项目列表', overview: '项目定位', stack: '系统技术栈', features: '工程亮点' },
      exp: { more: '查看详情', back: '返回主页', overview: '经历概述', highlights: '工程工作' },
      board: { title: '联系方式', email: '邮箱' },
      footer: { slogan: '联系方式', copied: '已复制 ✓' },
      specs: [
        { k: '教育', v: '耶鲁生物统计硕士 | UCSD 数据科学本科' },
        { k: '岗位', v: 'AI 工程师 · 软件工程师' },
        { k: '方向', v: 'Agents · RAG · 全栈开发' }
      ]
    }
  };

  var LINKS = {
    email: 'wtangshun2002@gmail.com',
    wechat: 'ptkoi_Augni9',
    github: 'https://github.com/PatrickTangwen',
    githubLabel: '@PatrickTangwen',
    linkedin: 'https://linkedin.com/in/wenhua-tang',
    linkedinLabel: 'in/wenhua-tang',
    resume: { en: 'assets/resume-en.pdf', zh: 'assets/resume-zh.pdf' }
  };

  var MARQUEE = ['PYTHON', 'LANGGRAPH', 'FASTAPI', 'RAG', 'REACT', 'TYPESCRIPT', 'POSTGRESQL', 'REDIS', 'CLOUDFLARE', 'DOCKER', 'PYTORCH', 'PROMETHEUS'];

  var PROJECTS = {
    en: [
      {
        slug: 'sungrid', no: '01', year: '2026', timeline: 'JUN 2026 – AUG 2026', title: 'SunGrid',
        gh: 'https://sungridplanner.com/', linkLabel: 'LIVE SITE ↗',
        desc: 'UCSD course-planning platform over 19K+ course-term records across 15 terms, combining sub-50ms discovery, schedule conflict detection, automated catalog releases, and serverless delivery.',
        tags: ['React 19', 'TypeScript', 'Cloudflare Workers', 'DuckDB'],
        overview: 'SunGrid is a full-stack course-planning system built around UCSD course data. The product combines fast course discovery and schedule planning on the front end with a versioned data-release pipeline and serverless backend, so catalog changes can be validated, published, deployed, and rolled back as an engineering system rather than a collection of static files.',
        stack: [
          { k: 'Frontend', v: 'React 19 · TypeScript · Zustand · Vite · TanStack Virtual' },
          { k: 'Backend', v: 'Cloudflare Workers · REST APIs · Hyperdrive' },
          { k: 'Data', v: 'Neon PostgreSQL · Drizzle ORM · Upstash Redis' },
          { k: 'Pipeline', v: 'Zod · DuckDB · Cloudflare R2' },
          { k: 'Quality', v: 'Playwright · GitHub Actions · Regression Tests' }
        ],
        features: [
          'Built faceted course search, schedule conflict detection, and virtualized catalog rendering over 19K+ course-term records across 15 terms, keeping search and UI response below 50ms.',
          'Engineered an automated ETL and catalog-release pipeline that normalizes multi-source course data, validates schemas with Zod, detects release diffs and duplicates with embedded DuckDB, and publishes versioned JSON snapshots to Cloudflare R2.',
          'Deployed the SPA and REST APIs on Cloudflare Workers, connecting to Neon PostgreSQL through Hyperdrive, managing sessions with Upstash Redis, and using Drizzle ORM for type-safe models and migrations.',
          'Automated preflight validation, backups, smoke tests, and rollback through GitHub Actions, with Playwright E2E and deterministic performance regression coverage protecting the release path.'
        ]
      },
      {
        slug: 'coursehub', no: '02', year: '2026', timeline: 'JUN 2026 – AUG 2026', title: 'CourseHub',
        gh: 'https://github.com/PatrickTangwen/CourseHub', linkLabel: 'GITHUB ↗',
        desc: 'Multi-agent course Q&A and planning system over 19K+ courses and 61K+ sections, using 13-class intent routing, hybrid RAG, resilient tools, memory, observability, and evaluation.',
        tags: ['ChromaDB', 'Redis', 'MCP', 'Prometheus'],
        overview: 'CourseHub is a multi-agent question-answering and planning system designed for mixed course queries: some questions require semantic understanding of course content, while others require exact facts such as schedules, locations, seat availability, or grading history. The system separates these retrieval modes, routes requests by intent, and adds reliability, memory, telemetry, and evaluation around the agent loop.',
        stack: [
          { k: 'Routing', v: 'LLM Reasoning · Embedding Similarity · Keyword Patterns · Dynamic Skills' },
          { k: 'Retrieval', v: 'ChromaDB Knowledge Docs · SQLite Course Index · LLM Reranking' },
          { k: 'Memory', v: 'Async Redis · ChromaDB Episodic Summaries · User Context' },
          { k: 'Reliability', v: 'MCP · TTL Cache · Timeouts · Circuit Breakers · Fallbacks' },
          { k: 'Evaluation', v: 'Prometheus · Intent Accuracy · Macro-F1 · LLM-as-Judge · Regression Tests' }
        ],
        features: [
          'Built 13-class intent classification and entity extraction by combining LLM reasoning, embedding similarity, and keyword-pattern signals, producing explainable primary / supporting-agent routing for facts, planning, general, and escalation requests.',
          'Architected a hybrid RAG pipeline with ChromaDB for semantic course knowledge and SQLite for deterministic schedule, location, availability, and grading lookup, plus query rewriting, parallel retrieval, and LLM reranking.',
          'Added intent-aware dynamic Skills and resilient MCP tools with TTL caching, timeout control, circuit breakers, fallbacks, and success-rate tracking so tool reliability can influence downstream agent routing.',
          'Implemented a three-tier memory and quality loop using asynchronous Redis, ChromaDB summaries and user context, and Prometheus Agent / Tool telemetry, validating behavior with Intent Accuracy, Macro-F1, LLM-as-Judge, and regression tests.'
        ]
      }
    ],
    zh: [
      {
        slug: 'sungrid', no: '01', year: '2026', timeline: '2026年6月 – 8月', title: 'SunGrid',
        gh: 'https://sungridplanner.com/', linkLabel: 'LIVE SITE ↗',
        desc: '覆盖 15 个学期、19K+ 课程学期记录的 UCSD 选课规划平台，集成低于 50ms 的课程检索、课表冲突检测、自动化 Catalog 发布与 Serverless 部署。',
        tags: ['React 19', 'TypeScript', 'Cloudflare Workers', 'DuckDB'],
        overview: 'SunGrid 是围绕 UCSD 课程数据构建的全栈选课规划系统。前端提供快速课程检索、课表规划与冲突检测，后端则把课程数据处理成可校验、可版本化、可发布、可回滚的 Catalog，并通过 Serverless 架构统一承载应用和 API。',
        stack: [
          { k: '前端', v: 'React 19 · TypeScript · Zustand · Vite · TanStack Virtual' },
          { k: '后端', v: 'Cloudflare Workers · REST APIs · Hyperdrive' },
          { k: '数据', v: 'Neon PostgreSQL · Drizzle ORM · Upstash Redis' },
          { k: '数据管线', v: 'Zod · DuckDB · Cloudflare R2' },
          { k: '质量保障', v: 'Playwright · GitHub Actions · 回归测试' }
        ],
        features: [
          '面向 15 个学期、19K+ 课程学期记录实现 Faceted Search、课表冲突检测与虚拟化 Catalog 渲染，将搜索和界面响应控制在 50ms 以内。',
          '构建自动化 ETL 与 Catalog Release Pipeline，对多源课程数据进行清洗与标准化，使用 Zod 执行 Schema 校验、DuckDB 进行版本差异和重复发布检测，并将版本化 JSON 快照发布至 Cloudflare R2。',
          '基于 Cloudflare Workers 统一承载 SPA 与 REST API，通过 Hyperdrive 连接 Neon PostgreSQL、Upstash Redis 管理 Session，并使用 Drizzle ORM 维护类型安全的数据模型与迁移。',
          '通过 GitHub Actions 自动执行部署前校验、数据库备份、Smoke Test 与 Rollback，并结合 Playwright E2E 和确定性性能回归测试保护发布链路。'
        ]
      },
      {
        slug: 'coursehub', no: '02', year: '2026', timeline: '2026年6月 – 8月', title: 'CourseHub',
        gh: 'https://github.com/PatrickTangwen/CourseHub', linkLabel: 'GITHUB ↗',
        desc: '覆盖 19K+ 课程与 61K+ Section 的 Multi-Agent 课程问答与规划系统，结合 13 类意图路由、Hybrid RAG、可靠性工具层、记忆、可观测性与评测闭环。',
        tags: ['ChromaDB', 'Redis', 'MCP', 'Prometheus'],
        overview: 'CourseHub 是一个面向课程问答与选课规划的 Multi-Agent 系统，核心问题是同时处理两类完全不同的查询：一类需要对课程内容做语义理解，另一类则要求准确返回时间、地点、名额、成绩等结构化事实。系统通过意图识别拆分检索路径，再在 Agent Loop 外围加入可靠性、记忆、Telemetry 与评测闭环。',
        stack: [
          { k: '意图路由', v: 'LLM Reasoning · Embedding 相似度 · 关键词 Pattern · Dynamic Skills' },
          { k: '检索', v: 'ChromaDB 知识库 · SQLite Course Index · LLM Reranking' },
          { k: '记忆', v: '异步 Redis · ChromaDB 历史摘要 · User Context' },
          { k: '可靠性', v: 'MCP · TTL Cache · Timeout · Circuit Breaker · Fallback' },
          { k: '评测', v: 'Prometheus · Intent Accuracy · Macro-F1 · LLM-as-Judge · 回归测试' }
        ],
        features: [
          '结合 LLM 语义推理、Embedding 相似度与关键词 Pattern 构建 13 类细粒度意图识别和实体抽取，并生成可解释的 Primary / Supporting Agent 路由，覆盖事实查询、选课规划、通用问题与 Escalation。',
          '设计 Hybrid RAG 检索架构：ChromaDB 负责课程知识的语义检索，SQLite Course Index 负责时间、地点、名额和成绩等确定性查询，并加入 Query Rewrite、并行召回与 LLM Reranking。',
          '结合意图路由实现 Dynamic Skills 注入，并封装带 TTL Cache、Timeout、Circuit Breaker、Fallback 和成功率统计的 MCP 工具，使工具可靠性能够反馈到后续 Agent 路由。',
          '实现三级记忆与质量闭环：异步 Redis 管理 Working Memory，ChromaDB 保存历史摘要与 User Context，Prometheus 记录 Agent / Tool Telemetry，并通过 Intent Accuracy、Macro-F1、LLM-as-Judge 与回归测试持续验证系统行为。'
        ]
      }
    ]
  };

  var TIMELINE = {
    en: [
      {
        slug: 'yale-som', no: '01', role: 'Data Operations Intern', org: 'YALE SCHOOL OF MANAGEMENT', date: 'JUL 2026 — PRESENT',
        summary: 'Engineering an agentic data workflow that turns unstructured operational records into controlled, auditable workbooks for downstream CRM and data-ingestion workflows.',
        desc: 'I’m building a controlled document-to-workbook workflow for data migration and operations, with agentic extraction and review wrapped in deterministic software boundaries so every change can be traced, validated, recovered, and inspected.',
        bullets: [
          'Architected a Python + LangGraph document-to-workbook workflow that abstracts Claude Code and Codex Agent SDKs behind swappable runtimes, using conditional routing and SQLite checkpoints to coordinate clarification, extraction, independent review, revision, and Human-in-the-Loop adjudication.',
          'Built a guardrailed Excel mutation layer with Pydantic, role-based authorization, cell-level allowlists, and openpyxl, enforcing a single audited write path with idempotent recovery, read-only reviewer isolation, and complete source / old-value / new-value provenance.',
          'Developed a FastAPI + React / TypeScript workflow console with Zustand and WebSockets for live execution events, interactive clarification, Pause / Resume / Cancel controls, run-history replay, review status, unresolved issues, and auditable artifact inspection.'
        ]
      },
      {
        slug: 'ysph', no: '02', role: 'Research Assistant', org: 'YALE SCHOOL OF PUBLIC HEALTH', date: 'OCT 2025 — PRESENT',
        summary: 'Building interactive research tooling and a guided AI agent for exploring paper evidence, metrics, cohort analyses, and large-scale patient embeddings.',
        desc: 'I build interfaces and AI tooling that make complex research results easier to inspect: one layer focuses on high-performance interactive visualization, while another exposes a bounded agent over typed evidence and analysis tools.',
        bullets: [
          'Built an interactive research website with Quarto and Observable JS for exploring paper evidence, metrics, ablations, pathways, and cohort analyses; rendered 114K+ patient embeddings with WebGL and moved data to Apache Arrow IPC, reducing payload size by 23% and accelerating parsing by 9.8× versus CSV.',
          'Engineered a guided research agent with Python / FastAPI, a bounded function-calling loop, and Pydantic-typed evidence tools; streamed tool activity and generated responses over SSE while enforcing explicit routing, structured provenance, data-access guardrails, and privacy-safe OpenTelemetry tracing.'
        ]
      },
      {
        slug: 'sdsc', no: '03', role: 'Software Engineering Intern', org: 'SAN DIEGO SUPERCOMPUTER CENTER', date: 'JUN 2023 — AUG 2023',
        summary: 'Worked across CRM integrations and full-stack service tooling, from a reusable Python data-access layer to React dashboards and Django REST backend services.',
        desc: 'I worked across the service-management stack, building reusable data integrations for an internal Dynamics CRM and contributing to both the customer-facing React dashboard and the Django / PostgreSQL backend behind it.',
        bullets: [
          'Engineered a Python integration layer for Microsoft Dynamics CRM, abstracting common data-access and operational workflows into reusable APIs that gave analysts and engineers a consistent programmatic interface for automation.',
          'Built reusable React.js and Material UI components for a service-management dashboard, integrated backend services, and used Docker to standardize local development and runtime environments for billing and service-status workflows.',
          'Developed RESTful backend services with Django REST Framework and PostgreSQL, implementing API endpoints, data models, and persistence logic for billing queries, service-status monitoring, and business operations.'
        ]
      }
    ],
    zh: [
      {
        slug: 'yale-som', no: '01', role: '数据运营实习生', org: '耶鲁大学管理学院 · YALE SCHOOL OF MANAGEMENT', date: '2026年7月 — 至今',
        summary: '构建面向数据迁移与治理场景的 Agentic Workflow，将非结构化业务档案转换为结构化、可审计、可追溯的工作簿，并衔接后续 CRM / 数据导入流程。',
        desc: '为数据迁移与运营场景构建受控的文档转工作簿流程：让 Agent 负责抽取、评审与修订，同时用确定性软件边界约束写入、恢复、权限与溯源，使每一次数据变更都能够被验证和追踪。',
        bullets: [
          '使用 Python + LangGraph 构建文档转工作簿的 Agentic Workflow，将 Claude Code 与 Codex Agent SDK 抽象为可替换 Runtime，通过条件路由与 SQLite Checkpoint 编排需求澄清、数据抽取、独立评审、修订和 Human-in-the-Loop 人工裁决。',
          '构建带 Guardrails 的 Excel Mutation 层，基于 Pydantic、角色鉴权、单元格级 Allowlist 与 openpyxl 形成统一写入通路，并支持幂等恢复、Reviewer 只读隔离以及 Source / Old Value / New Value 的完整溯源。',
          '开发 FastAPI + React / TypeScript 工作流控制台，使用 Zustand 与 WebSocket 实时呈现 Agent 执行事件，支持交互式澄清、Pause / Resume / Cancel、运行历史回放、评审状态、未解决问题与可审计产物查看。'
        ]
      },
      {
        slug: 'ysph', no: '02', role: '研究助理', org: '耶鲁大学公共卫生学院 · YALE SCHOOL OF PUBLIC HEALTH', date: '2025年10月 — 至今',
        summary: '构建交互式科研平台与 Guided AI Agent，用于探索论文证据、评测指标、Cohort 分析和大规模患者 Embedding。',
        desc: '负责把复杂研究结果做成更容易检查和探索的交互式工具：一部分工作聚焦大规模数据可视化与前端性能，另一部分通过受约束的 Agent 将论文证据和分析能力封装为类型化工具。',
        bullets: [
          '基于 Quarto 与 Observable JS 构建交互式科研网站，用于探索论文证据、指标、消融实验、通路与 Cohort 分析；通过 WebGL 渲染 114K+ 患者 Embedding，并将数据转换为 Apache Arrow IPC，使 Payload 体积下降 23%，解析速度相较 CSV 提升 9.8×。',
          '使用 Python / FastAPI 构建 Guided Research Agent，通过有界 Function Calling 循环与 Pydantic 类型化证据工具编排分析能力；使用 SSE 流式输出工具活动与生成结果，并加入明确路由、结构化溯源、数据访问 Guardrails 和隐私安全的 OpenTelemetry Trace。'
        ]
      },
      {
        slug: 'sdsc', no: '03', role: '软件工程实习生', org: '圣迭戈超级计算中心 · SAN DIEGO SUPERCOMPUTER CENTER', date: '2023年6月 — 8月',
        summary: '参与 CRM 集成与全栈服务平台开发，从 Python 数据访问封装，到 React 服务看板与 Django REST 后端数据服务。',
        desc: '参与服务管理平台的前后端开发，并为内部 Microsoft Dynamics CRM 构建可复用的数据集成层，工作覆盖数据访问、交互式看板以及 Django / PostgreSQL 后端服务。',
        bullets: [
          '为内部 Microsoft Dynamics CRM 构建 Python 集成层，将常用数据访问与业务操作抽象为可复用 API，为分析师和工程师提供一致的程序化接口，并降低自动化开发中的重复集成成本。',
          '开发 React.js + Material UI 可复用服务看板组件并集成后端服务，通过 Docker 统一本地开发与运行环境，支撑客户账单和服务状态等业务流程的可视化。',
          '使用 Django REST Framework + PostgreSQL 构建 RESTful 后端服务，设计 API Endpoint、数据模型与持久化逻辑，支撑账单查询、服务状态监控和业务数据处理。'
        ]
      }
    ]
  };

  var SKILLS = function (lang) {
    var names = lang === 'zh'
      ? ['编程语言', 'AI / 数据 / WEB', '基础设施']
      : ['PROGRAMMING', 'AI / DATA / WEB', 'INFRASTRUCTURE'];
    return [
      { name: names[0], items: ['Python', 'R', 'Java', 'JS / TS', 'C / C++', 'SQL', 'HTML / CSS'] },
      { name: names[1], items: ['PyTorch', 'scikit-learn', 'LangChain', 'LangGraph', 'FastAPI', 'React.js', 'Django REST', 'Node.js', 'WebGL', 'Spark'] },
      { name: names[2], items: ['PostgreSQL', 'SQLite', 'MongoDB', 'Redis', 'Kafka', 'Cloudflare Workers', 'AWS EC2', 'Docker', 'Kubernetes', 'Git'] }
    ];
  };

  var EDUCATION = {
    en: [
      {
        date: 'AUG 2025 – MAY 2027 (EXPECTED)', degree: 'M.S. · Biostatistics Data Science',
        school: 'Yale University · New Haven, CT',
        courses: 'Regression Analysis · Probability & Mathematical Statistics · Clinical Databases & Ontologies · Distributed Systems'
      },
      {
        date: 'SEP 2021 – DEC 2024', degree: 'B.S. · Data Science',
        school: 'UC San Diego · La Jolla, CA · GPA 3.854 / 4.0',
        courses: 'Cloud Computing · Natural Language Processing · System Programming · Machine Learning · Representation Learning · Reinforcement Learning'
      }
    ],
    zh: [
      {
        date: '2025年8月 – 2027年5月（预计）', degree: '生物统计与数据科学硕士',
        school: '耶鲁大学 · 康涅狄格州纽黑文',
        courses: '回归分析 · 概率论与数理统计 · 临床数据库与本体论 · 分布式系统'
      },
      {
        date: '2021年9月 – 2024年12月', degree: '数据科学学士',
        school: '加利福尼亚大学圣迭戈分校 · 拉霍亚 · GPA 3.854 / 4.0',
        courses: '云计算 · 自然语言处理 · 系统编程 · 机器学习 · 表征学习 · 强化学习'
      }
    ]
  };

  /* ---------------- icons ---------------- */

  var ICON = {
    mail: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.4"><rect x="2.5" y="5" width="19" height="14" rx="1"></rect><path d="M3.5 6.5 12 13 20.5 6.5"></path></svg>',
    mailBig: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4"><rect x="2.5" y="5" width="19" height="14" rx="1"></rect><path d="M3.5 6.5 12 13 20.5 6.5"></path></svg>',
    copy: '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.2" class="copy-ic"><rect x="9" y="9" width="12" height="12" rx="1.5"></rect><path d="M5.5 15H4.5A2 2 0 0 1 2.5 13V4.5a2 2 0 0 1 2-2H13a2 2 0 0 1 2 2v1"></path></svg>',
    linkedin: function (w) {
      return '<svg viewBox="0 0 24 24" width="' + w + '" height="' + w + '" fill="currentColor"><path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45z"></path></svg>';
    },
    github: function (w) {
      return '<svg viewBox="0 0 24 24" width="' + w + '" height="' + w + '" fill="currentColor"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.27-.01-1.17-.02-2.12-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.69 1.25 3.34.96.1-.75.4-1.25.72-1.54-2.55-.29-5.23-1.28-5.23-5.68 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.05 0 0 .96-.31 3.15 1.18.92-.26 1.9-.38 2.88-.39.98.01 1.96.13 2.88.39 2.19-1.49 3.15-1.18 3.15-1.18.62 1.59.23 2.76.11 3.05.73.81 1.18 1.83 1.18 3.09 0 4.41-2.69 5.38-5.25 5.67.41.35.77 1.05.77 2.12 0 1.53-.01 2.76-.01 3.14 0 .3.21.67.8.55C20.22 21.38 23.5 17.08 23.5 12 23.5 5.65 18.35.5 12 .5z"></path></svg>';
    },
    wechat: function (w) {
      return '<svg viewBox="0 0 24 24" width="' + w + '" height="' + w + '" fill="currentColor"><path d="M9.3 4C5.27 4 2 6.74 2 10.13c0 1.94 1.07 3.66 2.74 4.78l-.69 2.07 2.4-1.2c.63.17 1.29.28 1.98.3-.13-.44-.2-.9-.2-1.37 0-3.16 3.06-5.72 6.84-5.72.23 0 .46.01.68.03C15.02 6.09 12.42 4 9.3 4zM6.85 7.32c.5 0 .9.41.9.91s-.4.91-.9.91-.9-.41-.9-.91.4-.91.9-.91zm4.9 0c.5 0 .9.41.9.91s-.4.91-.9.91-.9-.41-.9-.91.4-.91.9-.91zM15.07 10c-3.27 0-5.93 2.19-5.93 4.9 0 2.7 2.66 4.9 5.93 4.9.6 0 1.18-.08 1.72-.22l2.06 1.03-.58-1.76c1.5-.94 2.66-2.36 2.66-3.95 0-2.71-2.65-4.9-5.86-4.9zm-2.07 2.62c.42 0 .76.35.76.77s-.34.77-.76.77-.76-.35-.76-.77.34-.77.76-.77zm4.14 0c.42 0 .76.35.76.77s-.34.77-.76.77-.76-.35-.76-.77.34-.77.76-.77z"></path></svg>';
    }
  };

  /* ---------------- state ---------------- */

  var state = {
    lang: readPref('wt-lang', /^zh\b/i.test(navigator.language || '') ? 'zh' : 'en'),
    theme: readPref('wt-theme', window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'),
    view: { name: 'main' },
    section: 'home'
  };
  var spyLock = 0;
  var pendingScrollSec = null;
  var copyTimers = {};

  function readPref(key, fallback) {
    try {
      var v = localStorage.getItem(key);
      return v === null ? fallback : v;
    } catch (e) { return fallback; }
  }
  function savePref(key, value) {
    try { localStorage.setItem(key, value); } catch (e) { /* private mode */ }
  }

  function t() { return UI[state.lang]; }
  function projects() { return PROJECTS[state.lang]; }
  function timeline() { return TIMELINE[state.lang]; }

  /* ---------------- templates ---------------- */

  function navHtml() {
    var s = t();
    var items = [
      { sec: 'home', label: s.nav.home },
      { sec: 'about', label: s.nav.about },
      { sec: 'projects', label: s.nav.projects }
    ];
    var links = items.map(function (it) {
      return '<div class="navlink nav-link" data-action="go" data-sec="' + it.sec + '" data-spy="' + it.sec + '">' + it.label + '</div>';
    }).join('');
    var menuItems = items.map(function (it) {
      return '<div class="navlink nav__menu-item" data-action="go" data-sec="' + it.sec + '" data-spy-menu="' + it.sec + '">' + it.label + '</div>';
    }).join('');
    var resumeHref = LINKS.resume[state.lang];
    return '' +
      '<div class="nav" id="nav">' +
        '<div class="nav__left">' +
          '<div class="navlink nav__logo" data-action="go" data-sec="home">WT<span>.</span></div>' +
          '<div class="nav__links">' + links + '</div>' +
        '</div>' +
        '<div class="nav__right">' +
          '<div class="nav__toggles">' +
            '<div class="lang-toggle">' +
              '<span class="navlink tog lang-toggle__btn' + (state.lang === 'en' ? ' is-on' : '') + '" data-action="set-lang" data-lang="en">EN</span>' +
              '<span class="navlink tog lang-toggle__btn' + (state.lang === 'zh' ? ' is-on' : '') + '" data-action="set-lang" data-lang="zh">中文</span>' +
            '</div>' +
            '<div class="navlink tog theme-toggle" data-action="toggle-theme">' +
              '<span class="theme-toggle__moon">◐</span>' + (state.theme === 'dark' ? 'LIGHT' : 'DARK') +
            '</div>' +
          '</div>' +
          '<a href="' + resumeHref + '" target="_blank" rel="noopener" class="nav__resume">' + s.nav.resume + ' ↓</a>' +
          '<div class="navlink tog nav__burger" data-action="toggle-menu"><span data-burger-icon>☰</span></div>' +
        '</div>' +
        '<div class="nav__scrim" data-action="toggle-menu"></div>' +
        '<div class="nav__menu">' +
          menuItems +
          '<a href="' + resumeHref + '" target="_blank" rel="noopener" class="nav__menu-resume">' + s.nav.resume + ' ↓</a>' +
        '</div>' +
      '</div>';
  }

  function boardHtml() {
    var s = t();
    var zh = state.lang === 'zh';
    return '' +
      '<div class="board rise d5" id="hero-board">' +
        '<div class="board__tilt"><div class="board__frame">' +
          '<div class="board__clip"><span></span></div>' +
          '<div class="board__paper">' +
            '<div class="board__head"><span class="board__title">' + s.board.title + '<span>.</span></span></div>' +
            '<div class="board__rows">' +
              '<div class="navlink board-row" data-action="copy-email">' +
                '<span class="board-row__icon board-row__icon--mail">' + ICON.mail + '</span>' +
                '<span class="board-row__txt">' +
                  '<span class="board-row__name">' + s.board.email + ICON.copy + '</span>' +
                  '<span class="board-row__sub" data-copy-label="email">' + LINKS.email + '</span>' +
                '</span>' +
              '</div>' +
              '<a href="' + LINKS.linkedin + '" target="_blank" rel="noopener" class="board-row' + (zh ? ' is-off' : '') + '">' +
                '<span class="board-row__icon board-row__icon--in">' + ICON.linkedin(15) + '</span>' +
                '<span class="board-row__txt">' +
                  '<span class="board-row__name">LinkedIn <span class="ext">↗</span></span>' +
                  '<span class="board-row__sub">' + LINKS.linkedinLabel + '</span>' +
                '</span>' +
              '</a>' +
              '<div class="navlink board-row' + (zh ? '' : ' is-off') + '" data-action="copy-wechat">' +
                '<span class="board-row__icon board-row__icon--wx">' + ICON.wechat(17) + '</span>' +
                '<span class="board-row__txt">' +
                  '<span class="board-row__name">微信' + ICON.copy + '</span>' +
                  '<span class="board-row__sub" data-copy-label="wechat">' + LINKS.wechat + '</span>' +
                '</span>' +
              '</div>' +
              '<a href="' + LINKS.github + '" target="_blank" rel="noopener" class="board-row">' +
                '<span class="board-row__icon board-row__icon--gh">' + ICON.github(16) + '</span>' +
                '<span class="board-row__txt">' +
                  '<span class="board-row__name">GitHub <span class="ext">↗</span></span>' +
                  '<span class="board-row__sub">' + LINKS.githubLabel + '</span>' +
                '</span>' +
              '</a>' +
            '</div>' +
          '</div>' +
        '</div></div>' +
      '</div>';
  }

  function heroHtml() {
    var s = t();
    var sp = state.lang === 'zh' ? '' : ' ';
    var specs = s.specs.map(function (spec, i) {
      var brk = i === 2 ? '<div class="spec-brk"></div>' : '';
      return brk +
        '<div class="spec">' +
          '<span class="spec__k">' + spec.k + '</span>' +
          '<span class="spec__v">' + spec.v + '</span>' +
        '</div>';
    }).join('');
    return '' +
      '<div id="sec-home" class="hero padHero">' +
        '<div class="hero__inner" id="hero-inner">' +
          '<div class="rise d2 hero__top">' +
            '<h1 class="hero__name">' + s.hero.name1 + sp + '<span>' + s.hero.name2 + '</span><span class="hero__name-dot">.</span></h1>' +
            '<div class="navlink hovtilt hero__status" data-action="go" data-sec="connect" title="' + s.hero.statusHint + '">' +
              '<span class="hero__status-txt"><span class="hero__status-dot"></span>' + s.hero.status + '</span>' +
            '</div>' +
          '</div>' +
          '<div class="rise d3 hero__specs" id="hero-specs">' + specs + '</div>' +
          '<div class="rise d4 hero__body">' +
            '<p class="hero__bio">' + s.hero.bio + '</p>' +
            '<div class="hero__cta">' +
              '<div class="navlink hovpop btn-cta btn-cta--primary" data-action="go" data-sec="projects">' + s.hero.cta1 + '</div>' +
              '<div class="navlink hovpop btn-cta btn-cta--ghost" data-action="go" data-sec="connect">' + s.hero.cta2 + '</div>' +
            '</div>' +
          '</div>' +
          boardHtml() +
        '</div>' +
      '</div>';
  }

  function marqueeHtml() {
    var items = MARQUEE.concat(MARQUEE).map(function (m) {
      return '<span class="marquee__item"><span>✦</span>' + m + '</span>';
    }).join('');
    return '<div class="marquee"><div class="marquee__track">' + items + '</div></div>';
  }

  function aboutHtml() {
    var s = t();
    var edu = EDUCATION[state.lang].map(function (ed) {
      return '<div class="edu-card">' +
        '<div class="edu-card__date">' + ed.date + '</div>' +
        '<div class="edu-card__degree">' + ed.degree + '</div>' +
        '<div class="edu-card__school">' + ed.school + '</div>' +
        '<p class="edu-card__courses">' + ed.courses + '</p>' +
      '</div>';
    }).join('');
    var exp = timeline().map(function (e, i) {
      return '<div class="navlink hovpop exp-card" data-action="open-exp" data-index="' + i + '">' +
        '<div class="exp-card__no">' + e.no + '</div>' +
        '<div class="exp-card__body">' +
          '<div class="exp-card__head">' +
            '<span class="exp-card__role">' + e.role + '</span>' +
            '<span class="exp-card__date">' + e.date + '</span>' +
          '</div>' +
          '<div class="exp-card__org">' + e.org + '</div>' +
          '<p class="exp-card__summary">' + e.summary + '</p>' +
          '<div class="read-more">' + t().exp.more + ' →</div>' +
        '</div>' +
      '</div>';
    }).join('');
    var skills = SKILLS(state.lang).map(function (g) {
      var chips = g.items.map(function (it) { return '<span class="skill-chip">' + it + '</span>'; }).join('');
      return '<div class="skill-card">' +
        '<div class="skill-card__head">' + g.name + '</div>' +
        '<div class="skill-card__items">' + chips + '</div>' +
      '</div>';
    }).join('');
    return '' +
      '<div id="sec-about" class="pad sec-about"><div class="container">' +
        '<div class="rise d1 kicker">' + s.about.kicker + '</div>' +
        '<p class="rise d2 about__intro">' + s.about.intro + '</p>' +
        '<div class="rise d2 rule-head"><span class="rule-head__label">' + s.about.eduTitle + '</span><span class="rule-head__line"></span></div>' +
        '<div class="grid2 edu-grid">' + edu + '</div>' +
        '<div id="sec-experience" class="rise d2 rule-head"><span class="rule-head__label">' + s.about.expTitle + '</span><span class="rule-head__line"></span></div>' +
        '<div class="exp-list">' + exp + '</div>' +
        '<div class="rise d2 rule-head"><span class="rule-head__label">' + s.about.skillsTitle + '</span><span class="rule-head__line"></span></div>' +
        '<div class="grid3">' + skills + '</div>' +
      '</div></div>';
  }

  function projectsHtml() {
    var s = t();
    var cards = projects().map(function (p, i) {
      var tags = p.tags.map(function (tg) { return '<span class="tag">' + tg + '</span>'; }).join('');
      return '<div class="navlink hovpop proj-card" data-action="open-project" data-index="' + i + '">' +
        '<div class="proj-card__head"><span class="proj-card__no">' + p.no + '</span><span class="proj-card__year">' + p.year + '</span></div>' +
        '<div class="proj-card__body">' +
          '<div class="proj-card__title">' + p.title + '</div>' +
          '<p class="proj-card__desc">' + p.desc + '</p>' +
          '<div class="proj-card__tags">' + tags + '</div>' +
          '<div class="proj-card__links">' +
            '<a href="' + p.gh + '" target="_blank" rel="noopener" class="btn-repo" data-stop>' + p.linkLabel + '</a>' +
            '<span class="read-more" style="margin-top:0">' + s.projects.readMore + ' →</span>' +
          '</div>' +
        '</div>' +
      '</div>';
    }).join('');
    return '' +
      '<div id="sec-projects" class="pad sec-projects" style="padding-top:8px"><div class="container">' +
        '<div class="rise d1 kicker">' + s.projects.title + '</div>' +
        '<div class="grid2">' + cards + '</div>' +
      '</div></div>';
  }

  function projectDetailHtml(p) {
    var s = t();
    var tags = p.tags.map(function (tg) { return '<span class="tag--big">' + tg + '</span>'; }).join('');
    var stack = p.stack.map(function (row) {
      return '<div class="stack-row"><span class="stack-row__k">' + row.k + '</span><span class="stack-row__v">' + row.v + '</span></div>';
    }).join('');
    var features = p.features.map(function (f) {
      return '<div class="feature-row"><span class="feature-row__bullet">▸</span><span class="feature-row__txt">' + f + '</span></div>';
    }).join('');
    return '' +
      '<div class="pad detail">' +
        '<div class="rise d1 detail__meta">' +
          '<span class="badge-no">' + p.no + '</span>' +
          '<span class="detail__date">' + p.timeline + '</span>' +
          '<div class="navlink hovpop btn-back" data-action="back-projects"><span class="btn-back__arrow">←</span>' + s.detail.back + '</div>' +
        '</div>' +
        '<div class="rise d1 detail__title">' + p.title + '</div>' +
        '<div class="rise d2 detail__tags">' +
          tags +
          '<a href="' + p.gh + '" target="_blank" rel="noopener" class="btn-repo btn-repo--sm">' + p.linkLabel + '</a>' +
        '</div>' +
        '<div class="panel">' +
          '<div class="panel__label">' + s.detail.overview + '</div>' +
          '<p class="panel__text">' + p.overview + '</p>' +
        '</div>' +
        '<div class="grid2">' +
          '<div class="panel panel--half panel--stack">' +
            '<div class="panel__label">' + s.detail.stack + '</div>' +
            '<div class="stack-rows">' + stack + '</div>' +
          '</div>' +
          '<div class="panel panel--half panel--features">' +
            '<div class="panel__label">' + s.detail.features + '</div>' +
            '<div class="feature-list">' + features + '</div>' +
          '</div>' +
        '</div>' +
      '</div>';
  }

  function expDetailHtml(e) {
    var s = t();
    var bullets = e.bullets.map(function (b) {
      return '<div class="feature-row"><span class="feature-row__bullet">▸</span><span class="feature-row__txt">' + b + '</span></div>';
    }).join('');
    return '' +
      '<div class="pad detail detail--exp">' +
        '<div class="rise d1 detail__meta">' +
          '<span class="badge-no">' + e.no + '</span>' +
          '<span class="detail__date">' + e.date + '</span>' +
          '<div class="navlink hovpop btn-back" data-action="back-experience"><span class="btn-back__arrow">←</span>' + s.exp.back + '</div>' +
        '</div>' +
        '<div class="rise d1 detail__title">' + e.role + '</div>' +
        '<div class="rise d2 detail__org"><span class="org-chip">' + e.org + '</span></div>' +
        '<div class="panel">' +
          '<div class="panel__label">' + s.exp.overview + '</div>' +
          '<p class="panel__text">' + e.desc + '</p>' +
        '</div>' +
        '<div class="panel">' +
          '<div class="panel__label" style="margin-bottom:18px">' + s.exp.highlights + '</div>' +
          '<div class="feature-list feature-list--roomy">' + bullets + '</div>' +
        '</div>' +
      '</div>';
  }

  function footerHtml() {
    var s = t();
    var zh = state.lang === 'zh';
    var mail =
      '<div class="navlink hovpop foot-btn" data-action="copy-email">' +
        '<span class="foot-btn__ic foot-btn__ic--mail">' + ICON.mailBig + '</span>' +
        '<span class="foot-btn__txt" data-copy-label="email">' + LINKS.email + '</span>' +
      '</div>';
    var li =
      '<a href="' + LINKS.linkedin + '" target="_blank" rel="noopener" class="hovpop foot-btn">' +
        '<span class="foot-btn__ic foot-btn__ic--in">' + ICON.linkedin(13) + '</span>' +
        '<span class="foot-btn__txt">' + LINKS.linkedinLabel + '</span>' +
      '</a>';
    var wx =
      '<div class="navlink hovpop foot-btn" data-action="copy-wechat">' +
        '<span class="foot-btn__ic foot-btn__ic--wx">' + ICON.wechat(19) + '</span>' +
        '<span class="foot-btn__txt" data-copy-label="wechat" data-copy-prefix="微信：">微信：' + LINKS.wechat + '</span>' +
      '</div>';
    var gh =
      '<a href="' + LINKS.github + '" target="_blank" rel="noopener" class="hovpop foot-btn">' +
        '<span class="foot-btn__ic foot-btn__ic--gh">' + ICON.github(18) + '</span>' +
        '<span class="foot-btn__txt">' + LINKS.githubLabel + '</span>' +
      '</a>';
    var links = zh ? mail + wx + gh : mail + li + gh;
    return '' +
      '<div id="sec-connect" class="footer">' +
        '<div class="footer__main">' +
          '<div class="footer__slogan">' + s.footer.slogan + '</div>' +
          '<div class="footer__links">' + links + '</div>' +
        '</div>' +
        '<div class="footer__bottom"><div class="footer__bottom-inner"><span>© 2026 WENHUA TANG</span></div></div>' +
      '</div>';
  }

  /* ---------------- rendering ---------------- */

  function render() {
    var app = document.getElementById('app');
    var content;
    if (state.view.name === 'project') {
      content = projectDetailHtml(projects()[state.view.index]);
    } else if (state.view.name === 'exp') {
      content = expDetailHtml(timeline()[state.view.index]);
    } else {
      content = heroHtml() + marqueeHtml() + aboutHtml() + projectsHtml();
    }
    app.innerHTML = navHtml() + content + footerHtml();
    document.documentElement.setAttribute('data-lang', state.lang);
    document.documentElement.setAttribute('lang', state.lang === 'zh' ? 'zh-CN' : 'en');
    updateSpy();
    measureBoard();
  }

  function applyTheme() {
    document.documentElement.setAttribute('data-theme', state.theme);
  }

  /* ---------------- nav / scroll ---------------- */

  // document-space Y via the offsetParent chain — unlike getBoundingClientRect,
  // this ignores the transient translateY of the rise entrance animation
  function docTop(el) {
    var y = 0;
    while (el) { y += el.offsetTop; el = el.offsetParent; }
    return y;
  }

  function scrollToSec(sec, smooth) {
    if (sec === 'connect') {
      var foot = document.getElementById('sec-connect');
      if (foot) window.scrollTo({ top: docTop(foot) - 62, behavior: smooth ? 'smooth' : 'auto' });
      return;
    }
    var el = document.getElementById('sec-' + sec);
    if (!el) return;
    // bare in-section headings (experience) get extra headroom below the
    // sticky nav on wide screens; section containers already carry their
    // own top padding, and mobile keeps the default offset
    var wide = window.matchMedia('(min-width: 768px)').matches;
    var off = (sec === 'experience' && wide) ? 120 : 62;
    var top = sec === 'home' ? 0 : docTop(el) - off;
    spyLock = Date.now() + 900;
    // the experience block lives inside the about section for nav purposes
    state.section = sec === 'experience' ? 'about' : sec;
    updateSpy();
    window.scrollTo({ top: Math.max(0, top), behavior: smooth ? 'smooth' : 'auto' });
  }

  function goSection(sec) {
    closeMenu();
    if (state.view.name !== 'main') {
      pendingScrollSec = sec;
      if (location.hash && location.hash !== '#') {
        location.hash = '';
      } else {
        showMain();
      }
    } else {
      scrollToSec(sec, true);
    }
  }

  function showMain() {
    state.view = { name: 'main' };
    render();
    if (pendingScrollSec) {
      var sec = pendingScrollSec;
      pendingScrollSec = null;
      // let layout settle before measuring the scroll target
      requestAnimationFrame(function () { scrollToSec(sec, false); });
    } else {
      window.scrollTo(0, 0);
    }
  }

  function updateSpy() {
    var inMain = state.view.name === 'main';
    ['home', 'about', 'projects'].forEach(function (sec) {
      var on = inMain && state.section === sec;
      var d = document.querySelector('[data-spy="' + sec + '"]');
      var m = document.querySelector('[data-spy-menu="' + sec + '"]');
      if (d) d.classList.toggle('active', on);
      if (m) m.classList.toggle('active', on);
    });
  }

  function onScroll() {
    if (state.view.name !== 'main') return;
    if (spyLock && Date.now() < spyLock) return;
    var y = window.scrollY + window.innerHeight * 0.35;
    var secs = ['projects', 'about', 'home'];
    for (var i = 0; i < secs.length; i++) {
      var el = document.getElementById('sec-' + secs[i]);
      if (el && (el.getBoundingClientRect().top + window.scrollY) <= y) {
        if (state.section !== secs[i]) {
          state.section = secs[i];
          updateSpy();
        }
        return;
      }
    }
  }

  /* ---------------- hero board ---------------- */

  function measureBoard() {
    var row = document.getElementById('hero-specs');
    var inner = document.getElementById('hero-inner');
    var board = document.getElementById('hero-board');
    if (!row || !inner || !board) return;
    var maxRight = 0;
    for (var i = 0; i < row.children.length; i++) {
      var c = row.children[i];
      if (!c.offsetHeight) continue;
      maxRight = Math.max(maxRight, c.getBoundingClientRect().right);
    }
    // board is absolute within the container: right 0, width 280px —
    // its left edge is derivable even while hidden
    var boardLeft = inner.getBoundingClientRect().right - 280;
    board.classList.toggle('is-hidden', maxRight + 24 >= boardLeft);
  }

  /* ---------------- menu ---------------- */

  function toggleMenu() {
    var nav = document.getElementById('nav');
    if (!nav) return;
    var open = nav.classList.toggle('menu-open');
    var icon = nav.querySelector('[data-burger-icon]');
    if (icon) icon.textContent = open ? '✕' : '☰';
  }
  function closeMenu() {
    var nav = document.getElementById('nav');
    if (nav && nav.classList.contains('menu-open')) toggleMenu();
  }

  /* ---------------- clipboard ---------------- */

  function flashCopied(kind, copiedText) {
    document.querySelectorAll('[data-copy-label="' + kind + '"]').forEach(function (el) {
      if (!el.dataset.original) el.dataset.original = el.textContent;
      el.textContent = copiedText;
    });
    clearTimeout(copyTimers[kind]);
    copyTimers[kind] = setTimeout(function () {
      document.querySelectorAll('[data-copy-label="' + kind + '"]').forEach(function (el) {
        if (el.dataset.original) el.textContent = el.dataset.original;
      });
    }, 1800);
  }

  function copyEmail() {
    var done = function () { flashCopied('email', t().footer.copied); };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(LINKS.email).then(done, function () {
        window.location.href = 'mailto:' + LINKS.email;
      });
    } else {
      window.location.href = 'mailto:' + LINKS.email;
    }
  }

  function copyWechat() {
    var done = function () { flashCopied('wechat', '已复制 ✓'); };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(LINKS.wechat).then(done, done);
    } else {
      done();
    }
  }

  /* ---------------- routing ---------------- */

  function parseHash() {
    var m = /^#\/(project|experience)\/([\w-]+)$/.exec(location.hash);
    if (!m) return { name: 'main' };
    var list = m[1] === 'project' ? projects() : timeline();
    for (var i = 0; i < list.length; i++) {
      if (list[i].slug === m[2]) {
        return { name: m[1] === 'project' ? 'project' : 'exp', index: i };
      }
    }
    return { name: 'main' };
  }

  function onHashChange() {
    var view = parseHash();
    if (view.name === 'main') {
      showMain();
    } else {
      state.view = view;
      closeMenu();
      render();
      window.scrollTo(0, 0);
    }
  }

  /* ---------------- events ---------------- */

  document.addEventListener('click', function (e) {
    // real links inside clickable cards must not trigger the card action
    var stop = e.target.closest('[data-stop]');
    if (stop) { e.stopPropagation(); return; }

    var el = e.target.closest('[data-action]');
    if (!el) return;
    var action = el.dataset.action;

    if (action === 'go') {
      goSection(el.dataset.sec);
    } else if (action === 'set-lang') {
      if (state.lang !== el.dataset.lang) {
        state.lang = el.dataset.lang;
        savePref('wt-lang', state.lang);
        render();
      }
    } else if (action === 'toggle-theme') {
      state.theme = state.theme === 'light' ? 'dark' : 'light';
      savePref('wt-theme', state.theme);
      applyTheme();
      // update the toggle label without re-rendering (keeps animations still)
      var tt = document.querySelector('.theme-toggle');
      if (tt) tt.innerHTML = '<span class="theme-toggle__moon">◐</span>' + (state.theme === 'dark' ? 'LIGHT' : 'DARK');
    } else if (action === 'toggle-menu') {
      toggleMenu();
    } else if (action === 'open-project') {
      location.hash = '#/project/' + projects()[Number(el.dataset.index)].slug;
    } else if (action === 'open-exp') {
      location.hash = '#/experience/' + timeline()[Number(el.dataset.index)].slug;
    } else if (action === 'back-projects') {
      goSection('projects');
    } else if (action === 'back-experience') {
      goSection('experience');
    } else if (action === 'copy-email') {
      copyEmail();
    } else if (action === 'copy-wechat') {
      copyWechat();
    }
  });

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', measureBoard);
  window.addEventListener('hashchange', onHashChange);

  /* ---------------- boot ---------------- */

  applyTheme();
  state.view = parseHash();
  render();
})();
