const {
  Document, Packer, Paragraph, TextRun, Header, Footer,
  AlignmentType, HeadingLevel, BorderStyle, PageNumber, PageBreak
} = require('docx');
const fs = require('fs');

const doc = new Document({
  styles: {
    default: {
      document: { run: { font: "宋体", size: 26, color: "222222" } }
    },
    paragraphStyles: [
      {
        id: "Heading1", name: "Heading 1", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { size: 36, bold: true, color: "1A1A1A", font: "黑体" },
        paragraph: { spacing: { before: 480, after: 200 }, outlineLevel: 0,
          border: { bottom: { style: BorderStyle.SINGLE, size: 2, color: "AAAAAA" } } }
      },
      {
        id: "Heading2", name: "Heading 2", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { size: 28, bold: true, color: "333333", font: "黑体" },
        paragraph: { spacing: { before: 360, after: 160 }, outlineLevel: 1 }
      }
    ]
  },
  sections: [{
    properties: {
      page: { margin: { top: 1800, right: 1440, bottom: 1800, left: 1440 } }
    },
    headers: {
      default: new Header({
        children: [new Paragraph({
          alignment: AlignmentType.RIGHT,
          border: { bottom: { style: BorderStyle.SINGLE, size: 2, color: "CCCCCC" } },
          children: [new TextRun({ text: "山在那里，我就去了  ·  乡村硅谷纪实", font: "宋体", size: 18, color: "888888" })]
        })]
      })
    },
    footers: {
      default: new Footer({
        children: [new Paragraph({
          alignment: AlignmentType.CENTER,
          border: { top: { style: BorderStyle.SINGLE, size: 1, color: "CCCCCC" } },
          children: [
            new TextRun({ text: "— ", font: "宋体", size: 18, color: "AAAAAA" }),
            new TextRun({ children: [PageNumber.CURRENT], font: "宋体", size: 18, color: "AAAAAA" }),
            new TextRun({ text: " —", font: "宋体", size: 18, color: "AAAAAA" })
          ]
        })]
      })
    },
    children: [
      // 封面
      new Paragraph({ spacing: { before: 1200, after: 200 }, alignment: AlignmentType.CENTER, children: [new TextRun({ text: "山在那里，我就去了", font: "黑体", size: 64, bold: true, color: "1A1A1A" })] }),
      new Paragraph({ spacing: { before: 0, after: 120 }, alignment: AlignmentType.CENTER, children: [new TextRun({ text: "——乡村硅谷纪实", font: "宋体", size: 30, color: "555555", italics: true })] }),
      new Paragraph({ spacing: { before: 600, after: 0 }, alignment: AlignmentType.CENTER, children: [new TextRun({ text: "文 / 杨辉", font: "宋体", size: 26, color: "555555" })] }),
      new Paragraph({ spacing: { before: 1600 }, alignment: AlignmentType.CENTER, children: [new TextRun({ text: "乡村硅谷创始人", font: "宋体", size: 22, color: "888888" })] }),
      new Paragraph({ spacing: { before: 60 }, alignment: AlignmentType.CENTER, children: [new TextRun({ text: "2026年4月  衢州东坪", font: "宋体", size: 22, color: "888888" })] }),
      new Paragraph({ children: [new PageBreak()] }),

      // 楔子
      new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("楔子：一个问题")] }),
      p("2013年，我问自己第一个问题：年轻人在大城市漂着，除了钱，还缺什么？"),
      p("2019年，我问自己第二个问题：人每天最宝贵的八小时，是不是可以在山水之间完成？"),
      p("2023年，我问自己第三个问题：AI来了，普通人能不能借助一台电脑，活得像一支军队？"),
      p("这三个问题，构成了我这十二年的全部答案。这篇文字，是其中一段路的记录。"),

      // 一
      new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("一、挡风遮雨")] }),
      p("如果你在2013年的广州走进一栋老楼，穿过昏暗的楼道，推开某扇门，你可能会愣住。"),
      p("里面是一个年轻人的世界。白板上密密麻麻写着代码和计划，几张折叠桌拼在一起，有人在敲键盘，有人在画图，角落里的人头戴耳机，跟着音乐轻轻晃动。这不是一家公司的格子间，也不是简陋的合租房——这是「优家」（YOU+）国际青年公寓的早期样本。"),
      p("我们给它起的口号是：", "挡风遮雨，有爱陪伴，互相关心，彼此点亮。"),
      p("那时候，北上广深每年涌入数以百万计的年轻人。他们白天在写字楼里挤地铁、赶方案、对PPT，晚上回到一个狭小的出租屋，房东不认识你，邻居不认识你，城市不认识你。人是被当成填满空间的螺丝钉来使用的——高效，但孤独。"),
      p("我们想做一件事：打破房东和租客之间纯粹的金钱关系，把「租房」变成「入住一个社群」。"),
      p("有人说这是情怀，说情怀不值钱。"),
      p("后来，雷军来了。"),
      p("那是一次普通的路演，我把想法讲了不到5分钟，雷军当场拍板：投1个亿。没有漫长的尽调，没有无数轮的谈判。他说，他看到的不只是一个商业模式，而是一代年轻人真实的精神需求。"),
      p("再后来，YOU+被评为中国创新创业50强——广州全市只有7家入选。习大大来了，两届总理来了，美国副国务卿访华也专程绕来参观。"),
      p("我不是为了炫耀这些荣誉来写这篇文章。我想说的是：", "当一件事真的对人有用，世界会替你背书。"),
      p("但这还不是我真正想做的那件事。"),

      // 二
      new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("二、去硅谷看一看")] }),
      p("有一年，我第一次站在旧金山。"),
      p("我去了谷歌，去了苹果，去了Facebook。我不是去参观那些光滑的玻璃幕墙和宽敞的咖啡厅，我是去看：这些公司的人，究竟是怎么工作的？"),
      p("我发现了一件事，让我心里堵了很久：", "创造力，需要空间。"),
      p("真正的技术突破，往往不是在格子间里想出来的。它需要你抬起头，看一眼窗外；它需要你走出去，吹一阵风；它需要你在某个饭后的傍晚，忽然说出一句话，然后整个项目的方向就变了。"),
      p("可我们的程序员在哪里？"),
      p("在北京、上海、深圳某栋写字楼的二十层，荧光灯打着，没有窗，或者有窗但没时间去看。一个萝卜一个坑，坐下，编，站起来，吃盒饭，再坐下。密度，是城市写字楼最大的价值——也是它最大的诅咒。"),
      p("我心里开始有一个念头：", "把「封闭开发」搬进山里，会怎样？"),
      p("所谓封闭开发，是互联网公司最常见的一种工作模式——项目冲刺的关键阶段，团队集中在一个地方，切断外界干扰，全力攻坚。这种模式下，人的专注度极高，产出往往是平时的三到五倍。"),
      p("那如果，「封闭」的地方不是某个郊区酒店，而是真正的山水之间呢？"),
      p("程序员抬头看到云，低头看到溪，晚上睡前听到蛙鸣，早上醒来有鸟叫——他们还会觉得工作是一件压榨生命的事吗？"),
      p("这个念头，就是「乡村硅谷」最初的种子。"),

      // 三
      new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("三、一百五十个村庄")] }),
      p("想法有了，接下来是选址。"),
      p("我用了整整一段时间，跑遍了江浙沪150多个村庄。"),
      p("山里的路不好走，有时候车开到一半就没了路，要下车走进去。我看了太湖边的，看了天目山脚下的，看了浙西南深处的。很多地方景色很好，但配套不行；有的地方交通还行，但太喧嚣，不够安静。"),
      p("最后，我来到衢州东坪。"),
      p("东坪在哪里？它是中国社会「毛细血管的末端」——最边缘、最偏远、最容易被人忘记的那种地方。从衢州市区驱车过去，山路弯弯绕绕，手机信号时有时无。"),
      p("我在那里站了很久。"),
      p("四面是山，一条溪流从脚下过，空气里有一股说不清楚的草木气息。我问自己：", "如果在这里都能做成，是不是全国哪里都能做成？"),
      p("我决定就是这里了。"),

      // 四
      new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("四、五百天里两百八十天的雨")] }),
      p("真正动工的时候，我才知道，选了一个多么「硬」的地方。"),
      p("首先是疫情。建设跨越了整整三年的封控期，材料进不来，人员调配困难，有时候连工人都凑不够。"),
      p("然后是雨。"),
      p("衢州东坪那几年，雨水多得异常。500天的建设周期，有280多天在下雨。山里的路一下雨就滑，大型机械根本无法进场——坡度太陡，路太窄，机器一歪就是事故。"),
      p("怎么办？"),
      p("人工。"),
      p("一锤一锤，一钎一钎，在岩层里凿出空间。我们的工人趴在悬崖边上，用手工的方式，把一块块石头一点点地啃开。"),
      p("那段日子，我有时候站在工地旁边，看着眼前的一切，心里会有一种奇怪的平静。不是麻木，而是某种确信——", "这件事是对的，所以再难也要做下去。"),
      p("我们不是在盖民宿，不是在做旅游，不是在玩情怀。我们是在造一种范式——", "让科技创作可以在绿水青山中发生的范式。"),
      p("悬崖上的社区，一点一点成形了。"),

      // 五
      new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("五、五十七岁的米兰")] }),
      p("2025年1月10日，是我记得很清楚的一个日子。"),
      p("那天，东坪山村里，有一个叫米兰的农民，57岁，从没用过电脑，不懂英语，甚至之前对「人工智能」这个词也只是听说过，并不明白是什么意思。"),
      p("在我们的AI培训结束后，米兰独立完成了一件事："),
      new Paragraph({ alignment: AlignmentType.CENTER, spacing: { before: 160, after: 160 }, children: [new TextRun({ text: "用AI编程，做出了自家农家乐的网站。", bold: true, font: "黑体", size: 30, color: "1A1A1A" })] }),
      p("用了多少时间？四天。"),
      p("这件事对我的震动，比雷军投资我的那一刻更大。"),
      p("雷军的1个亿，是精英世界对一个好想法的认可。而米兰的四天，是AI时代给每一个普通人悄悄打开的一扇门。"),
      p("我把这件事叫做「", "技术平权", "」。"),
      p("在过去，技术是有门槛的。你要懂代码，要懂英语，要有学历，要有资源，要有时间——技术的红利，始终在精英阶层的手里流转。普通人只能是技术进步的旁观者，甚至是被技术替代的那个人。"),
      p("但AI出现之后，这堵墙开始裂缝了。"),
      p("一个57岁的农民，可以用AI四天做出网站。那么一个下岗工人，一个全职妈妈，一个刚毕业的大学生，一个在村里守摊的小贩——他们可以用AI做什么？"),
      p("这个问题，让我睡不着觉。"),

      // 六
      new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("六、OPC：一个人，一支军队")] }),
      p("AI给了个体前所未有的能力，但个体还需要一种新的组织方式。"),
      p("我把这种方式叫做OPC——One Person Company，一人公司。"),
      p("但OPC不是字面意义上「只有一个员工的公司」。它的本质，是：", "AI时代，个体借助AI力量构建的专属数字组织形式和能力。"),
      p("OPC的方法论，我总结成五个字：", "小、易、快、轻、灵。"),
      new Paragraph({ spacing: { before: 80, after: 40 }, indent: { left: 480 }, children: [new TextRun({ text: "小：", bold: true, font: "黑体" }), new TextRun("主体形态小，经济原子化，不需要庞大的组织。")] }),
      new Paragraph({ spacing: { before: 40, after: 40 }, indent: { left: 480 }, children: [new TextRun({ text: "易：", bold: true, font: "黑体" }), new TextRun("入门门槛低，AI让技术不再是特权。")] }),
      new Paragraph({ spacing: { before: 40, after: 40 }, indent: { left: 480 }, children: [new TextRun({ text: "快：", bold: true, font: "黑体" }), new TextRun("运转节奏快，一个人决策，没有层层审批。")] }),
      new Paragraph({ spacing: { before: 40, after: 40 }, indent: { left: 480 }, children: [new TextRun({ text: "轻：", bold: true, font: "黑体" }), new TextRun("组织结构轻，低成本，低风险。")] }),
      new Paragraph({ spacing: { before: 40, after: 80 }, indent: { left: 480 }, children: [new TextRun({ text: "灵：", bold: true, font: "黑体" }), new TextRun("生存路径灵活，像水一样流动，哪里有机会就去哪里。")] }),
      p("衡量一个OPC是否成功，不一定是看它赚了多少钱，而是看这个个体是否具备了「一人当千军」的效能。"),
      p("乡村硅谷要做的，是让更多的人，进入OPC时代。"),
      p("我们在建立业务开放市场——把政府和企业的数字化业务，定向释放给OPC个体去承接；我们在建立认证体系（CQM）——与专业机构合作，给OPC一个可信赖的背书，让政府敢把业务发出去；我们既引进海外AI博士、大厂高管等精英OPC，也大力扶持「凡人OPC」——两者并行，顶天立地。"),

      // 七
      new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("七、山还在那里")] }),
      p("有人问我：你为什么不在城市做这件事？"),
      p("我说：因为山在那里。"),
      p("这不是一个诗意的比喻。我真正想说的是：", "如果连最偏远的地方，AI也能让普通人活得像一支军队，那这件事就真的成了。"),
      p("中国有太多的东坪。那些毛细血管末端的村庄，那些被城市化浪潮甩在身后的人，那些57岁的米兰，那些不懂英语但满腔热情的基层干部，那些想创业但没有资本的年轻人——他们不是时代的旁观者，他们是AI时代最值得被点亮的那批人。"),
      p("乡村硅谷，想做中国县域AI普惠的第一个样本。"),
      p("不是最大的，不是最赚钱的，但要是", "可以被复制的", "——复制到全国任何一个像东坪这样的地方，让那里的人，也能在山水之间，用AI，活出属于自己的那种轰轰烈烈。"),
      p("我不知道这条路还有多长。"),
      p("但我知道，山还在那里。"),

      // 尾注
      new Paragraph({ spacing: { before: 800 }, alignment: AlignmentType.RIGHT, children: [new TextRun({ text: "写于2026年4月，衢州东坪", font: "宋体", size: 22, italics: true, color: "888888" })] }),
      new Paragraph({ spacing: { before: 60 }, alignment: AlignmentType.RIGHT, children: [new TextRun({ text: "乡村硅谷创始人  杨辉", font: "宋体", size: 22, italics: true, color: "888888" })] }),
    ]
  }]
});

function p(text, boldPart, afterBold) {
  const children = [];
  if (boldPart) {
    if (text) children.push(new TextRun(text));
    children.push(new TextRun({ text: boldPart, bold: true }));
    if (afterBold) children.push(new TextRun(afterBold));
  } else {
    children.push(new TextRun(text));
  }
  return new Paragraph({ spacing: { before: 100, after: 100 }, children });
}

Packer.toBuffer(doc).then(buf => {
  fs.writeFileSync("/Users/yanghui/Desktop/乡村硅谷纪实文学_初稿.docx", buf);
  console.log("已保存到桌面");
});
