const {
  Document, Packer, Paragraph, TextRun, HeadingLevel,
  AlignmentType, BorderStyle, ShadingType, LevelFormat, PageNumber,
  Header, Footer, WidthType
} = require('docx');
const fs = require('fs');

const GOLD = "B8860B";
const DARK = "1A1A2E";
const GRAY = "555555";
const LIGHT_GRAY = "F5F5F5";
const ACCENT = "2E4057";

// ── helpers ──────────────────────────────────────────────────────────────────

function h(level, text, opts = {}) {
  const sizes  = [0, 48, 36, 28, 26];
  const spaces = [0, 360, 280, 220, 180];
  return new Paragraph({
    heading: [
      HeadingLevel.HEADING_1,
      HeadingLevel.HEADING_1,
      HeadingLevel.HEADING_2,
      HeadingLevel.HEADING_3,
    ][level - 1],
    spacing: { before: spaces[level], after: spaces[level] / 2 },
    ...opts,
    children: [new TextRun({ text, bold: true, size: sizes[level], color: level === 1 ? GOLD : DARK, font: 「微软雅黑」 })]
  });
}

function p(runs, opts = {}) {
  const children = typeof runs === 'string'
    ? [new TextRun({ text: runs, size: 24, font: 「微软雅黑」, color: DARK })]
    : runs;
  return new Paragraph({ spacing: { before: 80, after: 120 }, ...opts, children });
}

function bold(text) {
  return new TextRun({ text, bold: true, size: 24, font: 「微软雅黑」, color: DARK });
}

function normal(text) {
  return new TextRun({ text, size: 24, font: 「微软雅黑」, color: DARK });
}

function gold(text) {
  return new TextRun({ text, bold: true, size: 24, font: 「微软雅黑」, color: GOLD });
}

function hint(text) {
  // 【演讲提示】灰色斜体
  return new Paragraph({
    spacing: { before: 60, after: 60 },
    children: [new TextRun({ text, italics: true, size: 22, font: 「微软雅黑」, color: "999999" })]
  });
}

function divider() {
  return new Paragraph({
    spacing: { before: 160, after: 160 },
    border: { bottom: { style: BorderStyle.SINGLE, size: 4, color: "CCCCCC" } },
    children: []
  });
}

function sectionTag(text) {
  return new Paragraph({
    spacing: { before: 240, after: 120 },
    shading: { fill: ACCENT, type: ShadingType.CLEAR },
    children: [new TextRun({ text: "  " + text + "  ", bold: true, size: 28, color: "FFFFFF", font: 「微软雅黑」 })]
  });
}

function keyPoint(label, content) {
  return new Paragraph({
    spacing: { before: 100, after: 100 },
    indent: { left: 360 },
    children: [
      gold(「【」 + label + 「】」),
      normal("  " + content)
    ]
  });
}

function blockQuote(text) {
  return new Paragraph({
    spacing: { before: 120, after: 120 },
    indent: { left: 560, right: 560 },
    border: { left: { style: BorderStyle.SINGLE, size: 12, color: GOLD } },
    shading: { fill: "FFFFF8", type: ShadingType.CLEAR },
    children: [new TextRun({ text, italics: true, size: 24, font: 「微软雅黑」, color: ACCENT })]
  });
}

function noteBox(lines) {
  return [
    new Paragraph({
      spacing: { before: 180, after: 0 },
      shading: { fill: "F0F4F8", type: ShadingType.CLEAR },
      children: [new TextRun({ text: 「📋 演讲备注」, bold: true, size: 22, font: 「微软雅黑」, color: ACCENT })]
    }),
    ...lines.map(line =>
      new Paragraph({
        spacing: { before: 40, after: 40 },
        shading: { fill: "F0F4F8", type: ShadingType.CLEAR },
        indent: { left: 240 },
        children: [new TextRun({ text: "· " + line, size: 21, font: 「微软雅黑」, color: GRAY })]
      })
    ),
    new Paragraph({ spacing: { before: 60, after: 180 }, shading: { fill: "F0F4F8", type: ShadingType.CLEAR }, children: [] })
  ];
}

// ── content ───────────────────────────────────────────────────────────────────

const children = [

  // ── 封面信息 ──
  new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { before: 480, after: 120 },
    children: [new TextRun({ text: "AI 通识 + OPC 通识」, bold: true, size: 64, font: 「微软雅黑」, color: DARK })]
  }),
  new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { before: 0, after: 80 },
    children: [new TextRun({ text: 「开篇标准演讲稿」, size: 36, font: 「微软雅黑」, color: GOLD })]
  }),
  new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { before: 80, after: 80 },
    children: [new TextRun({ text: 「演讲者：杨辉（乡村硅谷创始人）」, size: 24, font: 「微软雅黑」, color: GRAY })]
  }),
  new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { before: 40, after: 40 },
    children: [new TextRun({ text: 「总时长：约 20 分钟｜AI 通识 10 分钟 + OPC 通识 10 分钟」, size: 22, font: 「微软雅黑」, color: GRAY })]
  }),
  new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { before: 40, after: 40 },
    children: [new TextRun({ text: 「适用场景：AI + OPC 系列课程开篇」, size: 22, font: 「微软雅黑」, color: GRAY })]
  }),
  new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { before: 40, after: 320 },
    children: [new TextRun({ text: 「【】内为演讲提示词，非朗读内容」, size: 20, italics: true, font: 「微软雅黑」, color: "AAAAAA" })]
  }),
  divider(),

  // ═══════════════════════════════════════════════════════
  //  第一段：AI 通识
  // ═══════════════════════════════════════════════════════
  sectionTag(「第一段：AI 通识    时长约 10 分钟」),
  new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { before: 200, after: 80 },
    children: [new TextRun({ text: 「《我们正站在人类历史上最大的一次技术革命路口》」, bold: true, size: 32, font: 「微软雅黑」, color: DARK })]
  }),

  divider(),

  hint(「【开场，停顿一秒，环视全场】」),
  p(「大家好。」),
  p(「在正式开始今天的课程之前，我想先问大家一个问题——"),
  p([bold(「你们觉得，人类历史上，哪一次技术革命影响最大？」)]),
  hint(「【停顿，等待回应或自答】」),
  p(「有人说是火的发现，有人说是蒸汽机，有人说是互联网。」),
  p([normal(「都对。但我今天想告诉你们的是：」), bold(「这些革命，都比不上我们正在经历的这一次。」)]),
  p([bold("AI，人工智能，是人类迄今为止最伟大的一次技术革命。不是之一。」)]),

  divider(),
  h(2, 「一、为什么说 AI 是最伟大的？」),
  p(「过去每一次技术革命，都是在替代人的」体力」。」),
  p(「蒸汽机替代了人的手臂，汽车替代了人的双腿，电力替代了人的眼睛——它们都是在放大人的」身体能力」。」),
  p([bold(「但 AI 是第一次，人类发明了一种可以替代，甚至放大」脑力」的工具。」)]),
  p(「这是本质上的不同。」),
  p(「当一个工具可以帮你思考、帮你写作、帮你编程、帮你分析、帮你决策，它就不只是工具了——它成了你的搭档，你的助手，你的虚拟团队。」),
  p([normal(「这一次，被替代和被放大的，是人类最引以为傲的东西：」), bold(「智识。」)]),

  divider(),
  h(2, 「二、AI 的五层底座——它为什么能做到这一切？」),
  p(「很多人觉得 AI 很神秘，其实它有非常清晰的底层逻辑。」),
  p(「原重庆市市长、著名经济学家黄奇帆先生，曾经用一个非常精辟的比喻来解释 AI 的五层架构。我借用他的框架，用最通俗的语言讲给大家听。」),
  hint(「【可配合手势，从下往上比划五层】」),

  keyPoint(「第一层：芯片」, "AI 的心脏基因。就像人的心脏，芯片决定了 AI 能跑多快、算多深。英伟达的 GPU、华为的昇腾，都是在争夺这颗」心脏」。」),
  keyPoint(「第二层：算力基础设施」, "AI 的骨骼与血管。数据中心是骨骼，通信网络是血管。没有强大的算力基础设施，再好的模型也跑不起来。」),
  keyPoint(「第三层：数据」, "AI 的五脏六腑。AI 靠数据」吃饭」。数据越丰富、越高质量，AI 就越聪明。谁掌握了数据，谁就掌握了 AI 的营养来源。」),
  keyPoint(「第四层：算法模型」, "AI 的大脑与灵魂。ChatGPT、DeepSeek、Claude——这些我们每天用的工具，都是算法模型的产物。特别是 DeepSeek，它用更少的资源实现了更强的能力，证明了一件事：算法创新可以弯道超车规模堆砌。这对中国，对我们每个人，都是极大的鼓励。」),
  keyPoint(「第五层：能源电力」, "AI 的底盘。大家可能没想到，AI 最大的瓶颈之一，其实是电。训练一个大模型，耗电量相当于几千户家庭一年的用电量。而中国在这一层有巨大优势——特高压输电技术、清洁能源装机全球第一。这是中国在 AI 时代一张被低估的王牌。」),
  p([bold(「五层合一，才构成了我们今天看到的 AI 奇迹。」)]),

  divider(),
  h(2, 「三、站在这个路口，我们每个人面临的选择」),
  p([bold(「当 AI 来了，我们每个人的位置在哪里？」)]),
  p(「我的答案是：AI 给每个人带来的，本质上是两件事——"),
  p([bold(「第一件事：战胜自我（从 0 到 1）」)]),
  p(「大多数普通人，通过使用 AI 工具，可以完成一次」从 0 到 1「的飞跃。这是一种战胜自我的状态——让今天的你，比昨天的你更强大。」),
  p(「以前，你要做一份漂亮的商业策划，可能需要找专业机构，花几万块，等几个月。现在，你打开 AI，一个上午就能完成。这就是战胜自我。」),
  p(「以前，你要搭建一个网站，要找程序员，要协调设计师，要花几个月。现在，你跟 AI 说清楚你想要什么，它帮你写代码、帮你设计，一两天就能跑起来。这也是战胜自我。」),
  p([bold(「第二件事：战胜他人（从 1 到 100 乃至 10000）」)]),
  p(「当你完成了」从 0 到 1「的自我超越之后，有一部分人会继续往前走——凭借自身的认知、努力和创新思维，他们不断超越身边的同行者，成为时代的佼佼者，从」1「走向」100「，乃至」10000「。」),
  p(「所以，AI 时代的个人进化，有两条轨道——"),
  p([bold(「向上的轨道：」), normal(「攀登技术高峰，追求」超级个体」、」一人独角兽」，这是属于 1% 精英的路径，令人仰望。」)]),
  p([bold(「向下的轨道：」), normal(「技术平权与 AI 普惠，让 99% 的普通人借助 AI 完成自我超越，获得增收，获得尊严。」)]),
  p([normal(「我，杨辉，我的使命，在于后者。」), bold(「让这条向下的路，更宽，更亮，更有人走。」)]),

  divider(),
  h(2, 「四、一个被忽视的群体——银发族群」),
  p(「在讲 AI 普惠的时候，我特别想提一个群体，这是我内心里觉得最有温度的话题。」),
  p([bold(「退休的老人，中老年群体。」)]),
  p(「这些年，社会在谈 AI，谈的都是年轻人、创业者、精英。好像 AI 时代是年轻人的盛宴，老年人只是旁观者。但我不这么看。」),
  p(「那些退休的老人，他们有丰富的人生阅历，有几十年的行业积累，有庞大的社会关系网络。他们缺少的，只是一把」数字钥匙」。」),
  p(「当 AI 工具足够易用——当一个退休的老人，坐在家里，打开手机，跟 AI 聊天，就能完成一些力所能及的数字化工作，哪怕每个月只增收几百块钱……"),
  blockQuote(「那不只是钱的问题。那是重新点燃了一个人对生命的热情和参与感。我们看到的，不再是背影，而是参与者。」),
  p([normal(「这是 AI 时代最有功德的事情之一。这个群体，我把他们称为——"), bold(「银发 OPC。」)]),
  p(「这个概念，我们等一下讲 OPC 的时候，还会深入展开。」),

  divider(),
  h(2, 「五、国家与个人，在下一个文明周期中的位置」),
  p(「在这个 AI 文明的转折点，有两个问题值得我们每个人认真对待：」),
  p([bold(「第一：国家在下一个技术文明周期中，处于什么战略位置？」)]),
  p(「中国有 DeepSeek 的算法突破，有全球最强的特高压电力网络，有 14 亿人口带来的海量应用场景。这些，是中国在 AI 时代的战略资产。我们不只是跟跑者，我们有机会成为引领者。」),
  p([bold(「第二：你个人，在下一个文明周期中，处于什么位置？」)]),
  p(「这是今天这门课，最想帮你回答的问题。」),
  p([normal("AI 的时代已经来了。不是即将来，是已经来了。站在这个路口，每个人都面临一个选择：」), bold(「是成为这场革命的受益者，还是旁观者？」)]),
  p(「今天你走进这个教室，是一个很好的开始。」),
  p([bold(「接下来，我要讲的 OPC，就是你在 AI 时代锚定个人坐标的那张地图。」)]),
  hint(「【自然过渡，喝口水，微笑】」),

  // ═══════════════════════════════════════════════════════
  //  第二段：OPC 通识
  // ═══════════════════════════════════════════════════════
  new Paragraph({ spacing: { before: 400, after: 0 }, children: [] }),
  sectionTag(「第二段：OPC 通识    时长约 10 分钟」),
  new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { before: 200, after: 80 },
    children: [new TextRun({ text: 「《一人公司：AI 时代，每个人都可以是一家公司》」, bold: true, size: 32, font: 「微软雅黑」, color: DARK })]
  }),

  divider(),
  h(2, 「一、先破一个误解」),
  p("OPC，One Person Company，一人公司。」),
  p(「很多人听到这个词，第一反应是：这不就是」个体户」吗？」),
  hint(「【停顿，微笑】」),
  p([bold(「不一样。差别很大。」)]),
  p([bold(「个体户是工业时代的概念——"), normal(「一个人扛着担子做生意。」)]),
  p([bold("OPC 是 AI 时代的概念——"), normal(「一个人驾驭一支数字军队做事业。」)]),
  p(「个体户的边界是体力和时间。你一个人，一天只有 24 小时，能做的事情是有限的。」),
  p(「但 OPC 不同。因为你有 AI。AI 不睡觉，不请假，不抱怨，不跳槽，它 24 小时待命，帮你完成内容创作、客户服务、数据分析、产品设计……"),
  blockQuote(「在这个时代，一个人，一台电脑，加上一组 AI 智能体，就可以驱动一家真正意义上的公司。」),

  divider(),
  h(2, 「二、什么是 OPC？——一个更大的定义」),
  p(「我对 OPC 的定义，比大多数人讲的要宽。大多数人讲 OPC，都在讲」创业」，讲」赚钱」。但我认为：」),
  blockQuote("OPC 的本质，不是公司，而是一种个体借助 AI 构建的专属数字组织能力。无论服务于商业、科研、治理还是创作，皆是 OPC。」),
  p(「什么意思？」),
  p(「一个科学家，用 AI 辅助科研，相当于拥有了一个 10 人的研究小组——这是 OPC。」),
  p("2024 年的诺贝尔化学奖，颁给了 DeepMind 的 Demis Hassabis。他本人是神经科学背景，不是化学家。但他用 AI 模型预测了蛋白质的三维结构，解决了人类生物学 50 年的悬案。」),
  blockQuote(「一个人，加上 AI，完成了一个 10 人团队几十年没能完成的事。这是 OPC 的力量。」),
  p(「一个政府官员，把自己的施政理念和治理经验注入 AI，形成专属的」政务智能体」，相当于配备了一个虚拟政务团队——这也是 OPC。」),
  p(「一个作家，用 AI 构建自己的创作工作室，一人同时承担编剧、导演、设计多重角色——这还是 OPC。」),
  p([bold("OPC 的衡量标准，不一定是金钱。而是：你是否借助 AI，构建了一套服务于你自己目标的数字组织能力。」)]),

  divider(),
  h(2, 「三、五字诀——OPC 最简洁的方法论」),
  p(「理解了 OPC 是什么，接下来我用五个字，帮大家记住 OPC 的核心方法论。」),
  new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { before: 160, after: 160 },
    children: [new TextRun({ text: 「小 · 易 · 快 · 轻 · 灵」, bold: true, size: 52, font: 「微软雅黑」, color: GOLD })]
  }),
  hint(「【每讲一个字，可竖起一根手指】」),

  keyPoint(「小——微小的小」, 「每一个微小的个体，都可以成为一个独立、完整、闭环的」小微数字经济体」。这打破了工业时代」规模才能产生效益」的逻辑。在数字世界，一个人的颗粒度，就是一家公司的全功能边界。」),
  keyPoint(「易——容易的易」, "AI 抹平了技术鸿沟。编程、设计、法务、数据分析，以前这些都是精英的专利。现在，你用自然语言跟 AI 说话，它就能帮你完成。这把原本只属于 1% 精英的生产能力，还给了 99% 的普通人。每个人都能轻松拿起 AI 这把」数字农具」。」),
  keyPoint(「快——快速的快」, 「创业，以前需要多久？一年？两年？漫长的产品开发，漫长的市场验证，最后才知道成不成。现在，AI 辅助下的 OPC，可以把这个周期压缩到天、甚至小时。低成本、高频次地测试市场，商业模式在萌芽期就能看到验证结果，快速变现。」),
  keyPoint(「轻——轻资产的轻」, 「一个人，一台电脑，一组 AI 智能体，就能驱动完整的价值链。不需要租办公室，不需要招团队，不需要备库存。所有传统公司里那些繁杂的部门——市场部、技术部、客服部、财务部——都可以用 AI 工作流来替代。把固定的组织成本，变成弹性的算力成本。」),
  keyPoint(「灵——灵活的灵」, "OPC 像水一样，可以渗透进任何细分领域。你可以做内容创作，可以做电商，可以做软件工具，可以做咨询服务。你可以随时调整方向，随时启停，不会被一个方向绑死。这种灵活性，大大降低了创业的风险，让更多人敢于尝试。」),
  p([bold(「记住这五个字：小、易、快、轻、灵。这是 AI 时代 OPC 创业的完整方法论。」)]),

  divider(),
  h(2, 「四、三种 OPC 人群——你是哪一种？」),
  p(「在座的每一个人，都可以找到自己在 OPC 世界里的位置。我把 OPC 人群分为三种：」),

  keyPoint(「第一种：精英 OPC", 「超级个体——海归技术精英、AI 专业人才、顶级科学家。他们用 AI 创造极致的商业价值，或者推动科技进步，或者引领文化创新。这是 OPC 金字塔的顶端，令人仰望。」),
  keyPoint(「第二种：凡人 OPC", 「这才是绝大多数人的路径。不需要是天才，不需要是专家。普通人借助 AI，每个月增收几百、几千、甚至一两万元。这是一种」小微数字经济体」。哪怕数额不算巨大，但你比以前的自己更强大了。这是通过技术手段实现的全民共富——不靠政策分配，靠自己的能力。」),
  p([bold(「第三种：银发 OPC。」), normal(「这是我最想强调，也是社会上最被忽视的一群人。」)]),
  p(「退休的老人，中老年群体。他们有经验，有人脉，有阅历，只是缺少工具。当 AI 工具足够简单，当他们可以用手机跟 AI 对话，哪怕每个月只赚几百块……"),
  p(「那不只是几百块的意义。」),
  p(「那是一个人重新找到了自己在社会中的位置。那是一把白发重新燃起的热情。」),
  blockQuote(「我们看到的不再是背影，而是参与者。银发 OPC，是 AI 普惠中，功德最大的那一笔。」),

  divider(),
  h(2, 「五、这门课，能给你什么？」),
  p(「今天，你来到这里，是因为你感受到了 AI 时代的浪潮。」),
  p(「你可能有点迷茫，不知道从哪里下手。你可能有点焦虑，担心自己被时代落下。这很正常。」),
  p([bold(「但我想告诉你：你已经在正确的路上了。」)]),
  p(「接下来的课程，我们要一起做一件事：帮你找到属于你自己的 OPC 路径。」),
  p(「不是让你成为超级个体，不是让你颠覆世界。」),
  blockQuote(「就是帮你完成那个最朴实的跨越——从 0 到 1，战胜昨天的自己。」),
  p(「用 AI 工具，让你比以前的你更强大，让你的生活比以前更有底气。」),
  p([bold(「这，就是我们一起学习 AI + OPC 的意义。」)]),
  p([bold(「好，我们正式开始今天的课程。」)]),
  hint(「【停顿，微笑，进入正式课程内容】」),

  divider(),
  ...noteBox([
    "AI 通识部分：侧重宏观，打开认知，建立 AI 时代感」,
    "OPC 通识部分：侧重落地，给出框架，让学员找到自己的位置」,
    「两段可连续讲，中间自然过渡，总时长约 20 分钟」,
    「关键情绪节点：银发 OPC 部分语速放慢，停顿加长，情感投入」,
    「五字诀部分可配合板书或 PPT 字卡，视觉强化记忆」,
    「最后收尾句」战胜昨天的自己」是整段演讲的情感落点，要有力量感」,
  ]),

  new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { before: 200, after: 80 },
    children: [new TextRun({ text: "V1.0 开篇标准讲词 · 2026-04-12 · 乡村硅谷」, size: 20, font: 「微软雅黑」, color: "BBBBBB" })]
  }),
];

// ── document ──────────────────────────────────────────────────────────────────

const doc = new Document({
  styles: {
    default: {
      document: { run: { font: 「微软雅黑」, size: 24, color: DARK } }
    },
    paragraphStyles: [
      {
        id: "Heading1", name: "Heading 1", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { size: 36, bold: true, color: DARK, font: 「微软雅黑」 },
        paragraph: { spacing: { before: 320, after: 160 }, outlineLevel: 0 }
      },
      {
        id: "Heading2", name: "Heading 2", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { size: 28, bold: true, color: ACCENT, font: 「微软雅黑」 },
        paragraph: { spacing: { before: 240, after: 120 }, outlineLevel: 1 }
      },
      {
        id: "Heading3", name: "Heading 3", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { size: 26, bold: true, color: DARK, font: 「微软雅黑」 },
        paragraph: { spacing: { before: 200, after: 100 }, outlineLevel: 2 }
      }
    ]
  },
  sections: [{
    properties: {
      page: { margin: { top: 1440, right: 1260, bottom: 1440, left: 1260 } }
    },
    headers: {
      default: new Header({
        children: [new Paragraph({
          alignment: AlignmentType.RIGHT,
          border: { bottom: { style: BorderStyle.SINGLE, size: 4, color: "CCCCCC" } },
          children: [
            new TextRun({ text: "AI + OPC 开篇演讲稿｜杨辉 · 乡村硅谷」, size: 18, font: 「微软雅黑」, color: "999999" })
          ]
        })]
      })
    },
    footers: {
      default: new Footer({
        children: [new Paragraph({
          alignment: AlignmentType.CENTER,
          children: [
            new TextRun({ text: 「第 ", size: 18, font: 「微软雅黑」, color: "AAAAAA" }),
            new TextRun({ children: [PageNumber.CURRENT], size: 18, font: 「微软雅黑」, color: "AAAAAA" }),
            new TextRun({ text: " 页」, size: 18, font: 「微软雅黑」, color: "AAAAAA" }),
          ]
        })]
      })
    },
    children
  }]
});

Packer.toBuffer(doc).then(buf => {
  const outPath = "/Users/yanghui/Desktop/AI通识+OPC通识_开篇演讲稿.docx";
  fs.writeFileSync(outPath, buf);
  console.log("✅ 已生成：」 + outPath);
});
