// Authentic Thoth Tarot Spreads (透特塔罗常用与进阶牌阵)
window.THOTH_SPREADS = [
  // ===== 三张主打 =====
  {
    id: 'th-three-dignity',
    name: '透特三张 · 本质与走向',
    subtitle: '核心 · 催化 · 显现',
    category: 'three',
    categoryLabel: '三张主打',
    featured: true,
    count: 3,
    tags: ['经典必抽', '元素呼应', '高频'],
    description: '结合透特“元素尊贵度”思路的三张阵：先看主体能量，再看推动或制约因素，最后落到现实显化。',
    sampleQuestions: ['这件事当下最核心的能量是什么？', '接下来该如何推进最顺畅？'],
    layoutType: 'row-3',
    positions: [
      { index: 0, label: '核心能量', short: '核心', hint: '主导当下局面的核心原型或元素气质。' },
      { index: 1, label: '催化/挑战', short: '催化', hint: '正在强化、转化或挑战核心能量的力量。' },
      { index: 2, label: '显现走向', short: '走向', hint: '能量融合后最易呈现的阶段性结果。' }
    ]
  },
  {
    id: 'th-three-time',
    name: '时间流三张',
    subtitle: '过去 · 现在 · 未来',
    category: 'three',
    categoryLabel: '三张主打',
    featured: true,
    count: 3,
    tags: ['趋势脉络', '通用高频'],
    description: '沿时间轴观察事件发展，配合十度占星区间与元素生克解读变化节奏。',
    sampleQuestions: ['这个决定未来几个月的走势如何？', '当前局势从哪里来、要往哪里去？'],
    layoutType: 'row-3',
    positions: [
      { index: 0, label: '过去', short: '过去', hint: '已经形成影响力的过往动因。' },
      { index: 1, label: '现在', short: '现在', hint: '此时此刻正活跃的主导主题。' },
      { index: 2, label: '未来', short: '未来', hint: '照当前惯性演化的近期趋势。' }
    ]
  },
  {
    id: 'th-three-advice',
    name: '现状 · 建议 · 结果',
    subtitle: '行动决策三张',
    category: 'three',
    categoryLabel: '三张主打',
    featured: true,
    count: 3,
    tags: ['决策参考', '职场学业'],
    description: '清晰对应客观局势、最值得采取的行动策略，以及行动后的阶段落点。',
    sampleQuestions: ['面对这次选择我该怎么行动？', '工作/学习下一步的突破口在哪里？'],
    layoutType: 'row-3',
    positions: [
      { index: 0, label: '当前局势', short: '现状', hint: '客观所处的资源、阻力与氛围。' },
      { index: 1, label: '行动建议', short: '建议', hint: '最契合透特能量的破局策略。' },
      { index: 2, label: '阶段结果', short: '结果', hint: '顺应建议推进后的较可能走向。' }
    ]
  },
  {
    id: 'th-three-rel',
    name: '关系共振三张',
    subtitle: '你 · 羁绊 · 对方',
    category: 'three',
    categoryLabel: '三张主打',
    featured: false,
    count: 3,
    tags: ['感情互动', '人际关系'],
    description: '观察两人各自的元素气质与彼此碰撞出来的互动主题。',
    sampleQuestions: ['我和TA近期关系能量如何流动？', '这段关系最需要觉察的重点是什么？'],
    layoutType: 'row-3',
    positions: [
      { index: 0, label: '你的能量', short: '你', hint: '你在这段互动中展现的态度与渴望。' },
      { index: 1, label: '彼此羁绊', short: '羁绊', hint: '牵引两人互动节奏的核心课题。' },
      { index: 2, label: '对方能量', short: '对方', hint: '对方展现出来的状态与需求。' }
    ]
  },
  {
    id: 'th-three-tri',
    name: '炼金三角阵',
    subtitle: '意图 · 考验 · 转化',
    category: 'three',
    categoryLabel: '三张主打',
    featured: false,
    count: 3,
    tags: ['炼金视角', '深度觉察'],
    description: '源自“艺术/炼金融合”思路：看清真正意图、识别摩擦考验，并找到升华契机。',
    sampleQuestions: ['目前遇到的卡点该如何炼金转化？', '什么阻碍了我真正想做的事？'],
    layoutType: 'triangle',
    positions: [
      { index: 0, label: '核心意图', short: '意图', hint: '你内心深处真正想显化的方向。' },
      { index: 1, label: '摩擦考验', short: '考验', hint: '逼迫你成长或暴露盲点的张力。' },
      { index: 2, label: '融合转化', short: '转化', hint: '能调和矛盾、打开新局面的关键钥匙。' }
    ]
  },

  // ===== 单张快抽 =====
  {
    id: 'th-single-daily',
    name: '每日一牌',
    subtitle: '透特当日指引',
    category: 'single',
    categoryLabel: '单张快抽',
    featured: true,
    count: 1,
    tags: ['快速晨抽', '日常练习'],
    description: '每天抽一张练习透特关键词、希伯来字母与占星十度，轻松建立牌感。',
    sampleQuestions: ['今天最适合关注哪股能量？', '今天给自己的一个提醒？'],
    layoutType: 'single',
    positions: [
      { index: 0, label: '今日主能量', short: '今日', hint: '今日最活跃的原型或元素提示。' }
    ]
  },
  {
    id: 'th-single-yn',
    name: '是 / 否倾向快抽',
    subtitle: '单张方向参考',
    category: 'single',
    categoryLabel: '单张快抽',
    featured: false,
    count: 1,
    tags: ['直觉快测', '简洁'],
    description: '看牌面元素的顺畅度与关键词，判断当下更偏向推进还是暂缓。',
    sampleQuestions: ['现在适合直接推进这件事吗？', '目前更适合坚持还是先观察？'],
    layoutType: 'single',
    positions: [
      { index: 0, label: '倾向提示', short: '倾向', hint: '留意是顺势推动，还是提示先调整再行动。' }
    ]
  },

  // ===== 进阶牌阵 =====
  {
    id: 'th-elem-4',
    name: '四元素圣阵',
    subtitle: '火 · 水 · 风 · 土',
    category: 'advanced',
    categoryLabel: '进阶牌阵',
    featured: false,
    count: 4,
    tags: ['透特特色', '全面体检'],
    description: '从四大元素维度全方位扫描当下生命状态：动力(火)、情感(水)、思维(风)、现实(土)。',
    sampleQuestions: ['我目前的四元素能量分布平衡吗？', '哪一个面向最需要我补强？'],
    layoutType: 'grid-4',
    positions: [
      { index: 0, label: '火 · 行动意志', short: '火·意志', hint: '热情、行动力与创造冲劲。' },
      { index: 1, label: '水 · 情感直觉', short: '水·情感', hint: '情绪流动、关系共情与潜意识。' },
      { index: 2, label: '风 · 思维沟通', short: '风·思维', hint: '认知视角、判断力与语言沟通。' },
      { index: 3, label: '土 · 现实落地', short: '土·现实', hint: '财务资源、身体状态与执行成果。' }
    ]
  },
  {
    id: 'th-tree-5',
    name: '生命之树 · 简化五张',
    subtitle: '源头 · 扩张 · 约束 · 核心 · 落地',
    category: 'advanced',
    categoryLabel: '进阶牌阵',
    featured: false,
    count: 5,
    tags: ['卡巴拉视角', '深度解析'],
    description: '浓缩生命之树中轴与左右柱能量，帮助从宏观与落地双维度透视复杂课题。',
    sampleQuestions: ['这个长期规划的整体结构如何？', '我该如何平衡扩张冲动与现实约束？'],
    layoutType: 'row-5',
    positions: [
      { index: 0, label: '源头初衷 (Kether)', short: '源头', hint: '最本质的起点与愿景。' },
      { index: 1, label: '扩张助力 (Chesed)', short: '扩张', hint: '帮助你拓展、成长的正面资源。' },
      { index: 2, label: '约束挑战 (Geburah)', short: '约束', hint: '需要划界、修剪或承压之处。' },
      { index: 3, label: '核心平衡 (Tiphareth)', short: '核心', hint: '整件事的灵魂焦点与调和点。' },
      { index: 4, label: '现实显现 (Malkuth)', short: '落地', hint: '最终呈现在物质与生活中的状态。' }
    ]
  }
];
