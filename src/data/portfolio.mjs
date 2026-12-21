export const positioning = ['从分析到决策', '从技术到应用'];

export const heroCopy = '过去 8 年，我做产业研究、政策分析和重大项目，也参与产品和软件建设。这个网站收录 2 个项目、7 项工作方法和 4 个公开仓库。';

export const featuredCase = {
  index: '01',
  title: '工业绿色微电网评价软件',
  summary: '评价标准原分散在政策文件、指标表与报告之中。我将这些内容整理为数据字段、计算规则和报告模板，参与前期研究、产品设计、测试与交付检查。已验证与待复核部分在详情页分开说明。',
  role: '需求梳理、流程与产品设计、测试及交付检查',
  focus: '将分散的评价标准转化为数据、计算与报告',
  href: '/projects/#industrial-energy-carbon-system'
};

export const demos = [
  {
    index: '02',
    title: '工业技术改造投资管理平台项目',
    kind: '内部功能版本 · 界面快照',
    summary: '将申报材料中的项目、角色和审批关系落实为台账、权限和工作台。',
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
    summary: '分析师此前需在政策文件、Excel 计算表与人工报告之间反复核对。该软件将数据导入、规则计算、审核和报告生成整合为同一流程。',
    role: '我负责组织需求梳理，参与业务流程设计、架构选型、测试和部署验证。',
    deliveryPath: '资料与 Excel → 数据导入 → 专业计算 → 审核 → 报告生成',
    publicScope: ['工作流结构', '系统范围', '测试与交付范围'],
    evidence: 'sanitized',
    problem: '评价指标分散在政策文件和多份表格中，一旦调整口径即需全套重算，出现差错时也难以追溯数据来源与计算依据。',
    decisions: [
      '依据分析师的实际作业顺序界定范围，优先贯通数据导入、计算、审核和报告生成四个核心环节，暂缓外围功能。',
      '部署方式服从交付环境约束；权限、日志、测试和回退方案一并纳入交付检查。'
    ],
    results: [
      '完成可部署版本，留存测试、部署和交付记录。',
      '项目数据、计算规则和报告输出已接入同一流程，减少人工反复转抄。'
    ],
    boundary: '不公开委托方、运行环境、账号、真实数据、合同、私有仓库和未授权代码。'
  },
  {
    id: 'industrial-digital-public-service-platform',
    index: '02',
    title: '工业技术改造投资管理平台项目',
    pillar: '从分析到决策 · 从技术到应用',
    summary: '申报阶段将政策要求分解为项目方案、建设任务和预算；建设阶段再把角色和审批关系落实为台账、权限、状态和工作台。',
    role: '申报阶段参与方案论证、预算与任务设计；建设阶段继续梳理材料，参与产品定义、流程与权限设计、功能检查和测试。',
    deliveryPath: '政策与产业问题 → 项目方案与任务 → 角色与对象 → 审批流程 → 权限、状态与工作台',
    publicScope: ['方案结构', '对象与角色设计', '审批流程', '权限与测试范围'],
    evidence: 'sanitized',
    problem: '此类项目容易前后脱节：申报材料表述偏笼统，进入开发后缺乏明确角色与验收依据；系统设计若简单照搬部门架构，又易忽视审核与退回路径。',
    decisions: [
      '申报阶段将政策目标、建设任务、预算与验收要求逐项对齐，为后续建设提供依据。',
      '设计阶段先厘清项目对象、角色、审批节点与退回路径，再据此确定页面、权限和接口。'
    ],
    results: [
      '完成申报与论证材料，明确建设任务和预算安排。',
      '完成内部功能版本，覆盖项目台账、角色权限、审批状态和工作台；正式用户验收测试、预生产验证和生产验收尚未开展。'
    ],
    prototypeShowcase: {
      status: '界面快照 · 公共门户首页',
      intro: '以下脱敏首页展示政策、项目与服务入口的组织方式。',
      images: [
        {
          src: '/images/projects/tech-reform-portal.png',
          width: 1440,
          height: 900,
          alt: '工业技术改造投资管理平台项目公共门户首页的脱敏样例界面',
          label: '公共门户首页',
          explanation: '政策说明、项目入口和办事指南集中置于首页，便于使用者先了解所需材料，再进入具体办理流程。',
          boundary: '脱敏样例界面，不含真实组织、项目、账号或运行地址。'
        }
      ]
    },
    boundary: '仅公开脱敏后的方案结构、流程和测试范围，不公开原始材料、用户数据、账号、运行地址或私有代码。'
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
    question: '面对大量分散材料，如何梳理出可供决策讨论的依据与选项？',
    summary: '提供五步研究工作流、A/B/C/D 证据分级、同级来源冲突处理模板，以及用于检查决策简报缺项的命令行工具。',
    homeSummary: '把研究材料整理成证据台账、冲突记录和决策包的工具。',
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
    methodBoundary: '脚本仅检查结构与缺项；来源是否可靠、最终如何取舍，仍须人工核实与裁定。',
    href: 'https://github.com/Anonymousyz/research-to-decision-toolkit'
  },
  {
    index: '02',
    title: '高质量 AI 写作',
    question: '方案、报告或技术文档署名发布前，应当重点核查哪些环节？',
    summary: '提供署前审稿标准，分别核查事实、推理与文风，并附主张与边界表、双层写法说明、15 篇虚构或脱敏判例，以及 5 个可安装的审稿技能。',
    homeSummary: '供方案、报告和技术文档署名前用的审稿标准。',
    status: '持续维护',
    version: 'v1.0.0',
    runtime: 'Markdown 标准与 Agent Skills',
    quickStart: {
      kind: 'guide',
      label: '阅读顺序',
      items: [
        '阅读 STANDARD.md，了解署前复查、否决情形和八个维度',
        '查阅 notes/，参考三线分审、证据边界和双层写法',
        '安装 pre-sign-review 或 three-line-audit 辅助署前审校'
      ]
    },
    proofTypes: ['评审标准', '脱敏判例', '校验脚本', 'Agent Skills'],
    methodBoundary: '清单有助于减少遗漏，但无法替代原始出处核验、专业人员审阅和作者的署名责任。',
    href: 'https://github.com/Anonymousyz/quality-ai-writing'
  },
  {
    index: '03',
    title: 'AI 上线否决卡',
    question: 'AI 方案投入真实业务前，还需补齐哪些前提条件？',
    summary: '零代码审查技能。围绕数据授权、模型边界、人工复核、日志追溯、回滚责任、评估、成本与演示差距八项逐一质询，附金融投研 AI 和企业多 Agent 审批等 5 个虚构示例。',
    homeSummary: '用来审查 AI 上线方案的零代码红队技能。',
    status: '可公开复查',
    version: '持续维护',
    runtime: 'Cursor、Codex、Antigravity',
    quickStart: {
      kind: 'guide',
      label: '使用步骤',
      items: [
        '安装 ai-launch-red-team 技能',
        '输入拟上线或试点的方案说明',
        '依据否决卡补齐证据、负责人和控制条件'
      ]
    },
    proofTypes: ['8 条否决条件', '七维快检', '5 个虚构示例', 'Agent Skill'],
    methodBoundary: '该技能仅依据输入描述指出缺口并提出追问，不核验事实，也不构成上线批准。',
    href: 'https://github.com/Anonymousyz/ai-launch-red-team'
  },
  {
    index: '04',
    title: 'AI 上线资源目录',
    question: '评测、监控、安全与监管参考方面，有哪些持续维护的开源工具？',
    summary: '收录 66 项经严格链接与元数据校验的公开资源（54 条 GitHub 元数据核验通过，上游归档仓库单独标注），覆盖评测框架、MCP 安全检查、可观测性与监管参考，并提供可机读 JSON 目录。',
    homeSummary: '66 项经链接与元数据核验的 AI 上线资源目录。',
    status: '持续维护',
    version: '持续维护',
    runtime: 'Markdown 目录、JSON Schema 与校验脚本',
    quickStart: {
      kind: 'guide',
      label: '使用顺序',
      items: [
        '通过 README 快速索引检索评测、监控、MCP 安全或监管参考',
        '查阅 data/link-check-report.json 确认最近一次核验结果',
        '如需程序读取，直接接入 data/resources.json'
      ]
    },
    proofTypes: ['66 项核验资源', 'JSON 目录与 Schema', '链接校验报告', '上游归档标注'],
    methodBoundary: '该目录仅核验链接可达性与仓库维护状态，不构成选型背书、安全认证或合规结论。',
    href: 'https://github.com/Anonymousyz/awesome-ai-production-readiness'
  }
];
