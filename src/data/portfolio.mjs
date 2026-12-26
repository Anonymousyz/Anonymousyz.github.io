export const positioning = ['从分析到决策', '从技术到应用'];

export const heroCopy = '过去 8 年，我做产业研究、政策分析和重大项目，也参与产品和软件建设。这个网站收录 2 个项目、7 项工作方法和 4 个公开仓库。';

export const featuredCase = {
  index: '01',
  title: '工业绿色微电网评价软件',
  summary: '一套评价标准分散在政策文件、指标表和报告之间，调整一处便需重新测算全部指标。我把这些规则整理为数据字段、计算逻辑和报告模板，参与前期研究、产品设计、测试与交付检查。软件已通过工业和信息化部验收，具体范围与公开边界见详情页。',
  role: '需求梳理、流程与产品设计、测试及交付检查',
  focus: '将分散的评价标准转化为数据、计算与报告',
  href: '/projects/#industrial-energy-carbon-system'
};

export const demos = [
  {
    index: '02',
    title: '工业技术改造投资管理平台项目',
    kind: '内部功能版本 · 界面快照',
    summary: '将申报材料中的项目、角色和审批关系落实为台账、权限、状态和工作台。',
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
    summary: '在评价工作现场，分析师常常需要在政策文件、Excel 表格与报告之间反复核对数据。这套软件把数据导入、规则计算、审核和报告生成串成一条工作线。',
    role: '我负责组织需求梳理，参与业务流程设计、架构选型、测试和部署验证。',
    deliveryPath: '资料与 Excel → 数据导入 → 专业计算 → 审核 → 报告生成',
    publicScope: ['工作流结构', '系统范围', '测试与交付范围'],
    evidence: 'sanitized',
    problem: '指标分散在政策文件和多份表格中，口径一经调整，整套计算需重新执行，出现差错也难以追溯至原始表格。',
    decisions: [
      '顺着分析师每天实际处理的顺序划定范围，先把最耗时的数据导入、计算、审核和报告生成接通，外围功能暂时留白。',
      '部署方式配合实际交付环境，把权限、日志、测试和出问题时的回退安排一并纳入交付检查。'
    ],
    results: [
      '形成可部署版本并已通过工业和信息化部验收，留存测试、部署和交付记录。',
      '项目数据、计算规则和报告输出已接入同一流程，减少了大量手工转抄。'
    ],
    boundary: '不公开委托方、运行环境、账号、真实数据、合同、私有仓库和未授权代码。'
  },
  {
    id: 'industrial-digital-public-service-platform',
    index: '02',
    title: '工业技术改造投资管理平台项目',
    pillar: '从分析到决策 · 从技术到应用',
    summary: '从一纸政策走到一套能运行的系统，中间隔着两段翻译：申报阶段要把政策要求拆成项目方案、建设任务和预算；建设阶段再把项目、角色和审批关系落实为台账、权限、状态和工作台。',
    role: '申报阶段我参与方案论证、预算和任务设计；建设阶段继续梳理材料，参与产品定义、流程与权限设计、功能检查和测试。',
    deliveryPath: '政策与产业问题 → 项目方案与任务 → 角色与对象 → 审批流程 → 权限、状态与工作台',
    publicScope: ['方案结构', '对象与角色设计', '审批流程', '权限与测试范围'],
    evidence: 'sanitized',
    problem: '这类跨阶段项目常见两头脱节：写申报时说得太泛，真到开发找不到明确的角色和验收依据；建系统时如果照搬部门架构，又容易把审核和退回路径漏在外面。',
    decisions: [
      '申报阶段把政策目标、建设任务、预算和验收要求逐项对上，让后面的建设有据可依。',
      '设计阶段先厘清项目对象、角色、审批节点与退回路径，再由此推导页面、权限和接口。'
    ],
    results: [
      '完成申报与论证材料，明确建设任务和预算安排。',
      '完成内部功能版本，覆盖项目台账、角色权限、审批状态和工作台；正式用户验收测试、预生产验证和生产验收尚未开展。'
    ],
    prototypeShowcase: {
      status: '界面快照 · 公共门户首页',
      intro: '展示政策、项目与办事指南的入口布局。',
      images: [
        {
          src: '/images/projects/tech-reform-portal.png',
          width: 1440,
          height: 900,
          alt: '工业技术改造投资管理平台项目公共门户首页的脱敏样例界面',
          label: '公共门户首页',
          explanation: '政策说明、项目入口和办事指南集中置于首页，方便使用者先确认材料要求再进入办理。',
          boundary: '脱敏样例界面，不含真实组织、项目、账号或运行地址。'
        }
      ]
    },
    boundary: '以上范围均为脱敏摘要，不公开原始材料、用户数据、账号、运行地址或私有代码。'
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
    title: '研究决策工具包（Research-to-Decision Toolkit）',
    question: '面对一大批分散材料，怎样一步步理出可供决策讨论的依据和选择？',
    summary: '把研究过程拆成 5 个步骤（对应研究页前 5 步，第 6 步复核由人工追踪），配合多源资料交叉核验、A/B/C/D 证据分级、同级来源冲突处理模板，以及检查决策简报缺项的命令行工具。pip 安装后即可用内置虚构样例试跑。',
    homeSummary: '将分散的研究材料按证据分级、记录来源冲突，用命令行检查缺项，生成可供讨论的决策简报。',
    status: '可公开复查',
    version: 'v0.6.0',
    runtime: 'Python 3.9+ 与 Markdown 模板',
    quickStart: {
      kind: 'command',
      label: '快速试用',
      items: [
        'r2d init brief.json',
        'r2d validate brief.json',
        'r2d report brief.json --output decision_report.md'
      ]
    },
    proofTypes: ['5 步研究工作流', '证据台账与冲突模板', 'CLI 校验', '虚构案例'],
    methodBoundary: '脚本只校验字段与缺项；来源真假和最终取舍仍需人工核实。',
    href: 'https://github.com/Anonymousyz/research-to-decision-toolkit'
  },
  {
    index: '02',
    title: '高质量 AI 写作',
    question: '一份方案、报告或技术文档准备署名发出去，先查哪几处隐患？',
    summary: '在方案、报告和技术文档署名前，分事实、推理和文风 3 条线审查（对应写作页的四层与四轮做法）。附主张与边界表、双层写法说明（公共正文 + 专业附件）与 15 篇虚构或脱敏的前后对照案例，提供 pre-sign-review、three-line-audit、ai-prose-detect、mock-reader、case-intake 共 5 个审稿技能。',
    homeSummary: '在方案、报告和技术文档署名前，借助 AI 审稿技能分事实、推理和文风三线审查，排查口径混淆、越界外推等问题。',
    status: '持续维护',
    version: 'v1.0.0',
    runtime: 'Markdown 标准与 Agent Skills',
    quickStart: {
      kind: 'guide',
      label: '使用步骤',
      items: [
        '阅读 STANDARD.md，了解署名前复查、否决情形和 8 个维度',
        '查阅 notes/，参考三线分审、证据边界和双层写法',
        '安装 pre-sign-review 或 three-line-audit 等技能辅助署名前审校'
      ]
    },
    proofTypes: ['评审标准', '15 篇对照案例', '校验脚本', 'Agent Skills'],
    methodBoundary: '清单能减少漏查，不代替原始出处核验和作者的署名责任。',
    href: 'https://github.com/Anonymousyz/quality-ai-writing'
  },
  {
    index: '03',
    title: 'AI 上线否决卡',
    question: '一套 AI 方案演示效果很惊艳，进入真实业务前还有哪些条件没补齐？',
    summary: '面向拟上线的 AI 方案整理公开风险核查表，借助支持本地技能文件的 AI 工具运行。对照 8 条一票否决红线与 7 维快检（业务价值、数据边界、质量评估、人工复核、日志审计、运维成本、组织采纳）逐项核查，提供与 GB/T 45081—2024（ISO/IEC 42001）及 NIST AI RMF 关注点的对应参考，附金融投研 AI 和企业多 Agent 审批等 5 个虚构示例。',
    homeSummary: '面向拟上线的 AI 方案，借助 AI 审阅技能对照 8 条红线与 7 个维度逐项核查，识别数据、权限和回滚等环节的缺口。',
    status: '可公开复查',
    version: 'v1.0.0',
    runtime: '支持本地规则/技能文件的 AI 编程工具（如 Cursor、Codex 等）',
    quickStart: {
      kind: 'guide',
      label: '使用步骤',
      items: [
        '安装 ai-launch-red-team 技能',
        '输入拟上线或试点的方案说明',
        '依据否决卡补齐证据、负责人和控制条件'
      ]
    },
    proofTypes: ['8 条否决红线', '7 维快检', '5 个虚构示例', 'Agent Skill'],
    methodBoundary: '仅依据输入文字提出追问，不核验事实，也不视作上线批准。',
    href: 'https://github.com/Anonymousyz/ai-launch-red-team'
  },
  {
    index: '04',
    title: 'AI 上线资源目录',
    question: '想找评测、可观测性、安全或监管参考工具时，有哪些公开选择及维护状态？',
    summary: '整理 AI 评测与安全工具公开索引并核验 66 项资源链接可达性：其中 54 项为 GitHub 仓库（已校验维护元数据，含 1 项自建清单披露与 5 项上游已归档单独标注），12 项为 NIST、OWASP、OECD 等标准指南与基础论文参考。覆盖评测框架、MCP（模型上下文协议）安全检查、可观测性与监管参考，附机读 JSON 目录。',
    homeSummary: '汇总 66 项评测、安全与监管参考资源，以脚本核验链接可达性与维护状态，并单独标注已归档项目。',
    status: '持续维护',
    version: 'v0.4.0',
    runtime: 'Markdown 目录、JSON Schema 与校验脚本',
    quickStart: {
      kind: 'guide',
      label: '使用步骤',
      items: [
        '通过 README 快速索引检索评测、可观测性、MCP 安全或监管参考',
        '查阅 data/link-check-report.json 确认最近一次核验结果',
        '如需程序读取，直接接入 data/resources.json'
      ]
    },
    proofTypes: ['66 项核验资源', '54 项 GitHub 校验', 'JSON 目录与 Schema', '5 项上游归档标注'],
    methodBoundary: '只确认链接可达与维护状态，不构成选型背书或合规结论。',
    href: 'https://github.com/Anonymousyz/awesome-ai-production-readiness'
  }
];
