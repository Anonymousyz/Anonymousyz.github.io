export const positioning = ['从分析到决策', '从技术到应用'];

export const heroCopy = '过去 8 年，我做产业研究、政策分析和重大项目，也参与产品和软件建设。这个网站收录 2 个项目、7 项工作方法和 4 个公开仓库。';

export const featuredCase = {
  index: '01',
  title: '工业绿色微电网评价软件',
  summary: '评价标准原来分散在政策文件、指标和报告中。我把它们整理成数据字段、计算规则和报告模板，参与前期研究、产品设计、测试和交付检查。本页同时说明哪些已验证，哪些仍待专业复核。',
  role: '前期研究、产品设计、测试和交付检查',
  focus: '把评价标准写进数据、计算和报告',
  href: '/projects/#industrial-energy-carbon-system'
};

export const demos = [
  {
    index: '02',
    title: '工业技术改造投资管理平台项目',
    kind: '内部功能版本 · 界面快照',
    summary: '把申报材料里的项目、角色和审批关系写进台账、权限和工作台。',
    href: '/projects/#industrial-digital-public-service-platform'
  }
];

export const workLoop = [
  { index: '01', title: '问题界定', description: '说清谁要解决什么问题，现有流程又受哪些条件限制。' },
  { index: '02', title: '范围确定', description: '确定需求范围、优先顺序、主要风险和验收条件。' },
  { index: '03', title: '设计建设', description: '把业务流程、数据和专业规则写进系统功能。' },
  { index: '04', title: '验证交付', description: '完成测试和复核，检查部署与回退安排。' },
  { index: '05', title: '整理留存', description: '把反复使用、已经验证的做法留下来，整理成工具、模板和记录。' }
];

export const evidenceStates = [
  { key: 'public', label: '可公开复查', tone: 'verified' },
  { key: 'sanitized', label: '真实项目，内容已脱敏', tone: 'sanitized' },
  { key: 'pending', label: '尚待外部验证', tone: 'pending' }
];

export const projects = [
  {
    id: 'industrial-energy-carbon-system',
    index: '01',
    title: '工业绿色微电网评价软件',
    pillar: '从分析到决策 · 从技术到应用',
    summary: '系统照着分析师处理资料、Excel 和报告的顺序来设计，包含数据导入、专业计算、审核、报告生成、权限和日志。',
    role: '我组织需求梳理，参与工作流程设计、架构选择、测试和部署验证。',
    deliveryPath: '资料与 Excel → 数据导入 → 专业计算 → 审核 → 报告生成',
    publicScope: ['工作流结构', '系统范围', '测试与交付范围'],
    evidence: 'sanitized',
    problem: '分析师原来要在分散的资料、Excel 和人工报告之间反复切换。团队需要一条工作流程，既能追查数据来路，也能复核计算过程。',
    decisions: [
      '产品范围按分析师的实际工作顺序来定，先把数据导入、计算、审核和报告生成接起来。',
      '部署方式根据交付条件确定；权限、日志、测试和回退一并列入交付检查。'
    ],
    results: [
      '完成可部署版本，并留存测试、部署和交付记录。',
      '项目数据、专业计算和报告已经接入同一条工作流程。'
    ],
    boundary: '本页不公开委托方、运行环境、账号、真实数据、合同、私有仓库和未授权代码。'
  },
  {
    id: 'industrial-digital-public-service-platform',
    index: '02',
    title: '工业技术改造投资管理平台项目',
    pillar: '从分析到决策 · 从技术到应用',
    summary: '申报阶段，要把政策要求落实到项目方案、建设任务和预算。进入建设阶段，再把项目、角色和审批关系整理成台账、权限、状态和工作台。',
    role: '我参与申报论证、预算和建设任务设计。进入建设阶段后，我继续梳理材料，参与产品定义、流程和权限设计、功能检查与测试。',
    deliveryPath: '政策与产业问题 → 项目方案与任务 → 角色与对象 → 审批流程 → 权限、状态与工作台',
    publicScope: ['方案结构', '对象与角色设计', '审批流程', '权限与测试范围'],
    evidence: 'sanitized',
    problem: '申报时，政策目标要落到可以建设、可以验收的任务上；建设时，材料里的角色、流程和监管要求也要落实到系统里。',
    decisions: [
      '申报阶段逐项核对政策目标、建设任务、预算和验收要求。',
      '建设阶段梳理项目对象、角色、审批节点和退回路径，再据此确定页面、权限和接口。'
    ],
    results: [
      '完成项目申报与论证材料，明确建设任务和预算安排。',
      '已完成内部功能版本，覆盖项目台账、角色权限、审批状态和工作台。正式用户验收测试、预生产验证和生产验收尚未完成。'
    ],
    prototypeShowcase: {
      status: '公共门户首页 · 界面快照',
      intro: '用一张脱敏主页，说明政策、项目与服务入口如何面向使用者安排。',
      images: [
        {
          src: '/images/projects/tech-reform-portal.png',
          width: 1440,
          height: 900,
          alt: '工业技术改造投资管理平台项目公共门户首页的脱敏样例界面',
          label: '公共门户首页',
          explanation: '政策信息、项目入口和服务指南集中在公共门户首页，方便使用者先了解事项，再进入办理。',
          boundary: '脱敏样例界面，不含真实组织、项目、账号或运行地址。'
        }
      ]
    },
    boundary: '本页只公开脱敏后的方案结构、流程和测试范围，不公开原始材料、用户数据、账号、运行地址和私有代码。'
  }
];

const techReformProject = projects.find((item) => item.id === 'industrial-digital-public-service-platform');
const techReformPortal = techReformProject.prototypeShowcase.images[0];

export const homeEvidence = {
  projectId: techReformProject.id,
  projectTitle: techReformProject.title,
  label: techReformPortal.label,
  src: techReformPortal.src,
  width: techReformPortal.width,
  height: techReformPortal.height,
  alt: techReformPortal.alt,
  boundary: techReformPortal.boundary,
  href: `/projects/#${techReformProject.id}`
};

export const tools = [
  {
    index: '01',
    title: 'Research-to-Decision Toolkit',
    question: '材料很多，怎样把问题、证据和选择说清楚？',
    summary: '提供五步研究工作流、A/B/C/D 证据评级、同级来源冲突裁决与轻量决策简报校验，把待决定的问题、证据、备选和下一步整理成可上会的决策包。',
    homeSummary: '一套把研究材料整理为证据台账、冲突裁决与决策包的工具。',
    status: '可公开复查',
    version: 'v0.6.0',
    runtime: 'Python 3.9+ 与 Markdown 模板',
    quickStart: {
      kind: 'command',
      label: '三步试用',
      items: [
        'r2d init brief.json',
        'r2d validate brief.json',
        'r2d report brief.json --output decision_report.md'
      ]
    },
    proofTypes: ['五步研究工作流', '证据台账与冲突模板', 'CLI 校验', '虚构案例'],
    methodBoundary: '工具只检查材料结构，不判断来源是否真实，也不代替负责人作决定。',
    href: 'https://github.com/Anonymousyz/research-to-decision-toolkit'
  },
  {
    index: '02',
    title: '高质量 AI 写作',
    question: '方案、报告或技术文档署名前，怎么判断它经不经得起审阅？',
    summary: '提供署前总标准、三线分审（事实 / 推理 / 文风）、主张与边界表、双层写法及 15 篇虚构或脱敏判例，并附 5 个可安装审稿技能。',
    homeSummary: '一套供方案、报告和技术文档署名前使用的审稿标准。',
    status: '持续维护',
    version: 'v1.0.0',
    runtime: 'Markdown 标准与 Agent Skills',
    quickStart: {
      kind: 'guide',
      label: '阅读顺序',
      items: [
        '从 STANDARD.md 了解署前复查、否决情形和八个维度',
        '按 notes/ 查看三线分审、证据边界和双层写法',
        '安装 pre-sign-review 或 three-line-audit 做署前复查'
      ]
    },
    proofTypes: ['评审标准', '脱敏判例', '校验脚本', 'Agent Skills'],
    methodBoundary: '它只提供审稿标准和检查顺序，不能代替事实核查、专业审核，也不能替作者承担署名责任。',
    href: 'https://github.com/Anonymousyz/quality-ai-writing'
  },
  {
    index: '03',
    title: 'AI 上线否决卡',
    question: '一份 AI 上线方案在接触真实业务前还缺哪些条件？',
    summary: '按数据授权、模型边界、人工复核、日志追溯、回滚负责、评估、成本和演示差距逐项追问，含金融投研 AI 与企业多 Agent 审批等 5 个虚构示例。',
    homeSummary: '一项用于审查 AI 上线方案的零代码红队技能。',
    status: '可公开复查',
    version: '持续维护',
    runtime: 'Cursor、Codex、Antigravity',
    quickStart: {
      kind: 'guide',
      label: '使用步骤',
      items: [
        '安装 ai-launch-red-team 技能',
        '粘贴准备上线或试点的方案描述',
        '根据否决卡补齐证据、责任和控制条件'
      ]
    },
    proofTypes: ['8 条否决条件', '七维快检', '5 个虚构示例', 'Agent Skill'],
    methodBoundary: '技能只根据方案描述提出缺口和追问，不核实事实，也不构成批准。',
    href: 'https://github.com/Anonymousyz/ai-launch-red-team'
  },
  {
    index: '04',
    title: 'AI 上线资源目录',
    question: '准备评审或落地 AI 应用时，去哪查经过核验的评测、监控、安全与治理工具？',
    summary: '收录 66 项经严格核验的公开资源（54 条 GitHub 元数据校验通过，标注上游归档状态），覆盖评测框架、MCP 安全检查、可观测性与监管参考，并提供可机读 JSON 目录。',
    homeSummary: '一份经严格链接与元数据核验的 66 项 AI 上线资源目录。',
    status: '持续维护',
    version: '持续维护',
    runtime: 'Markdown 目录、JSON Schema 与校验脚本',
    quickStart: {
      kind: 'guide',
      label: '使用顺序',
      items: [
        '按 README 快速索引找到评测、监控、MCP 安全或监管参考',
        '查看 data/link-check-report.json 确认最近一次严格核验结果',
        '接入 data/resources.json 做自动化检索或内部选型参考'
      ]
    },
    proofTypes: ['66 项核验资源', 'JSON 目录与 Schema', '链接校验报告', '上游归档标注'],
    methodBoundary: '目录只核验链接、仓库元数据与归档状态，不构成选型背书、安全认证或合规结论。',
    href: 'https://github.com/Anonymousyz/awesome-ai-production-readiness'
  }
];
