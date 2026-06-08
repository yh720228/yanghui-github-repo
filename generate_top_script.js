const fs = require('fs');
const { Document, Packer, Paragraph, TextRun, HeadingLevel, AlignmentType, LevelFormat, Spacing, BorderStyle } = require('docx');

const doc = new Document({
    styles: {
        default: {
            document: {
                run: { font: "Arial", size: 24 },
            },
        },
        paragraphStyles: [
            {
                id: "Title",
                name: "Title",
                basedOn: "Normal",
                run: { size: 48, bold: true, color: "000000" },
                paragraph: { spacing: { before: 240, after: 120 }, alignment: AlignmentType.CENTER }
            },
            {
                id: "Heading1",
                name: "Heading 1",
                basedOn: "Normal",
                next: "Normal",
                quickFormat: true,
                run: { size: 36, bold: true, color: "2E74B5" },
                paragraph: { spacing: { before: 240, after: 240 }, outlineLevel: 0 }
            },
            {
                id: "Heading2",
                name: "Heading 2",
                basedOn: "Normal",
                next: "Normal",
                quickFormat: true,
                run: { size: 30, bold: true, color: "2E74B5" },
                paragraph: { spacing: { before: 180, after: 180 }, outlineLevel: 1 }
            },
            {
                id: "ScriptNote",
                name: "Script Note",
                basedOn: "Normal",
                run: { size: 20, color: "888888", italics: true },
                paragraph: { spacing: { before: 120, after: 120 } }
            },
            {
                id: "SpokenText",
                name: "Spoken Text",
                basedOn: "Normal",
                run: { size: 28, color: "000000" },
                paragraph: { spacing: { line: 360, before: 120, after: 120 }, indent: { left: 480 } }
            }
        ],
    },
    sections: [{
        children: [
            new Paragraph({ text: "《AI 普惠与数字化履职：政协委员的“数字进化”之路》", style: "Title" }),
            new Paragraph({ text: "—— 专题培训完整授课脚本（精修增补版） ——", alignment: AlignmentType.CENTER }),
            new Paragraph({ text: "主讲人：杨辉", alignment: AlignmentType.CENTER, spacing: { after: 400 } }),

            new Paragraph({ text: "第一部分：开篇——从优家到乡村硅谷，从青年之家到创新之谷（20 分钟）", heading: HeadingLevel.HEADING_1 }),
            
            new Paragraph({ text: "【场控提示：走上讲台，站定，目光环视全场，深呼吸，面带微笑开场】", style: "ScriptNote" }),
            new Paragraph({ 
                style: "SpokenText", 
                children: [new TextRun("各位委员，大家好！今天非常荣幸能来到衢江区政协，和大家一起聊聊‘AI’。")] 
            }),
            new Paragraph({ 
                style: "SpokenText", 
                children: [new TextRun("在座的各位，都是各行各业的精英。提到 AI，大家可能第一反应是那种冷冰冰的、实验室里的高科技，或者是大城市写字楼里的专利。但今天我想告诉大家：")] 
            }),
            new Paragraph({ 
                style: "SpokenText", 
                children: [new TextRun({ text: "AI 不仅是冰冷的代码，它更是一种温暖的普惠力量，是属于我们每一个平凡人的‘数字农具’。", bold: true })] 
            }),

            new Paragraph({ text: "1. 创业缘起：优家国际青年公寓（YOU+）", heading: HeadingLevel.HEADING_2 }),
            new Paragraph({ text: "【场控提示：语调变得深情，略带回忆感】", style: "ScriptNote" }),
            new Paragraph({ 
                style: "SpokenText", 
                children: [new TextRun("在讲技术之前，我想先分享一段我的创业故事。")] 
            }),
            new Paragraph({ 
                style: "SpokenText", 
                children: [new TextRun("十二年前，我们在北上广深等一线城市创办了‘优家’（YOU+）国际青年公寓。那时候我们的初心非常纯粹，就是看到那些在大城市拼搏的年轻人，住得太没有尊严了。我当时写下了十六个字：")] 
            }),
            new Paragraph({ 
                style: "SpokenText", 
                children: [new TextRun({ text: "‘挡风遮雨，有爱陪伴，互相关心，彼此点亮’。", bold: true, size: 32 })] 
            }),
            new Paragraph({ 
                style: "SpokenText", 
                children: [new TextRun("雷军先生只听了我 5 分钟的讲述，就决定投资一个亿。那几年，习大大、以及两届总理都曾亲临视察。为什么？因为它不只是一个租房项目，它是一个关于‘青年之家’的社会实验。")] 
            }),

            new Paragraph({ text: "2. 思维升维：解决“工作 8 小时”的痛点", heading: HeadingLevel.HEADING_2 }),
            new Paragraph({ text: "【场控提示：语速稍微加快，展现思考的深度】", style: "ScriptNote" }),
            new Paragraph({ 
                style: "SpokenText", 
                children: [new TextRun("解决了‘住’的问题，我开始思考那‘工作的 8 小时’。我去硅谷考察 Google、Facebook、Apple，我发现真正的创新力，不是在‘养鸡场’一样的写字楼格子里逼出来的，而是在自由、尊重人性的空间里‘长’出来的。")] 
            }),
            new Paragraph({ 
                style: "SpokenText", 
                children: [new TextRun("于是我回到了家乡，回到了衢州，创办了‘乡村硅谷’。")] 
            }),
            new Paragraph({ 
                style: "SpokenText", 
                children: [new TextRun({ text: "从‘优家’到‘乡村硅谷’，我们实现了从‘青年之家’到‘创新之谷’的跨越。", bold: true, color: "2E74B5" })] 
            }),

            new Paragraph({ text: "3. 落地实践：在东坪的岩层中凿出未来", heading: HeadingLevel.HEADING_2 }),
            new Paragraph({ 
                style: "SpokenText", 
                children: [new TextRun("很多人问我：‘杨辉，你为什么选东坪？那么偏，那么苦。’")] 
            }),
            new Paragraph({ 
                style: "SpokenText", 
                children: [new TextRun("我的逻辑很简单：东坪是衢江的‘毛细血管末端’，是最难啃的骨头。如果这种‘自然疗愈+高效科创’的模式在东坪能成，那全国就都能成！")] 
            }),
            new Paragraph({ 
                style: "SpokenText", 
                children: [new TextRun("我们历经 500 天，其中 280 天都在下雨。我们在坚硬的岩层中一锤一钎地凿，终于打造出了那个悬崖上的科技社区。")] 
            }),

            new Paragraph({ text: "4. 旗帜理论：技术平权与“凡人变超人”", heading: HeadingLevel.HEADING_2 }),
            new Paragraph({ text: "【场控提示：语气变得坚定，强调普惠的意义】", style: "ScriptNote" }),
            new Paragraph({ 
                style: "SpokenText", 
                children: [new TextRun("在东坪，我见证了一个奇迹：57 岁的当地农民米兰，不懂英语，甚至没怎么摸过电脑。通过我们的 AI 培训，她仅用 4 天时间，就独立开发出了自己农家乐的网站。")] 
            }),
            new Paragraph({ 
                style: "SpokenText", 
                children: [new TextRun("这就是‘技术平权’！AI 打破了过去资本、学历、地域对财富和能力的垄断。")] 
            }),
            new Paragraph({ 
                style: "SpokenText", 
                children: [new TextRun({ text: "它让每一个‘凡人’都能通过 AI 杠杆，变成一个拥有‘数字组织力’的‘超人’。", bold: true })] 
            }),

            new Paragraph({ text: "第二部分：通识篇——AI 的“超级心法”（15 分钟）", heading: HeadingLevel.HEADING_1 }),
            
            new Paragraph({ text: "1. 核心定义：OPC 是你的“专属数字组织力”", heading: HeadingLevel.HEADING_2 }),
            new Paragraph({ 
                style: "SpokenText", 
                children: [new TextRun("大家以后不要把 OPC 简单理解为‘一人公司’。它的本质，是一个人借助 AI 构建的‘专属数字组织能力’。")] 
            }),
            new Paragraph({ 
                style: "SpokenText", 
                children: [new TextRun("无论您是服务于商业、科研、还是咱们政协的履职治理，只要您学会了用 AI 驱动任务，您就是一个 OPC。")] 
            }),

            new Paragraph({ text: "2. 交互心法：角色 + 场景 + 目标 + 全链路闭环", heading: HeadingLevel.HEADING_2 }),
            new Paragraph({ 
                style: "SpokenText", 
                children: [new TextRun("想让 AI 成为您的超级幕僚，请记住这个公式：角色 + 场景 + 目标 + 全链路闭环。")] 
            }),
            new Paragraph({ 
                style: "SpokenText", 
                children: [new TextRun("比如，您想写一份关于衢江化工园区转型的提案，不要只说‘帮我写个提案’，而要说：‘你现在是高级政协幕僚（角色），帮我调研该行业的最新绿色政策（场景），写一份 1500 字的规范提案（目标），并帮我设计一个园区数字化转型的示意图（全链路闭环）。’")] 
            }),
            new Paragraph({ 
                style: "SpokenText", 
                children: [new TextRun("这就是从‘要一只手’到‘要一个智库’的转变。")] 
            }),

            new Paragraph({ text: "第三部分：实操演示——AI 全链路赋能的力量（45 分钟）", heading: HeadingLevel.HEADING_1 }),
            new Paragraph({ text: "【场控提示：此处切换到大屏幕，准备演示 H5 播放器和可灵视频生成过程】", style: "ScriptNote" }),
            
            new Paragraph({ text: "1. 视觉震撼：AI “数字制片人”", heading: HeadingLevel.HEADING_2 }),
            new Paragraph({ 
                style: "SpokenText", 
                children: [new TextRun("大家请看大屏幕。这段 4K 电影质感的‘姑蔑古国’宣传片，它的原始素材，就来自于咱们委员手里的一份普通 Word 文档。")] 
            }),
            new Paragraph({ 
                style: "SpokenText", 
                children: [new TextRun("（演示 H5 网页）这不仅仅是视频，这是一个‘全链路赋能’的资产包。")] 
            }),

            new Paragraph({ text: "2. 五大模块解析：指挥官式履职", heading: HeadingLevel.HEADING_2 }),
            new Paragraph({ 
                style: "SpokenText", 
                children: [new TextRun("一个完整的‘AI 全链路赋能’，包含 5 个关键动作：")] 
            }),
            new Paragraph({ 
                style: "SpokenText", 
                children: [new TextRun("第一，政策语义审计：校准导向，让你的提案‘踩在点子上’。")] 
            }),
            new Paragraph({ 
                style: "SpokenText", 
                children: [new TextRun("第二，数据仿真模拟：将‘大概可行’变成‘科学推算’。")] 
            }),
            new Paragraph({ 
                style: "SpokenText", 
                children: [new TextRun("第三，多模态 IP 生成：现场生成‘姑小蔑’这种文创形象。")] 
            }),
            new Paragraph({ 
                style: "SpokenText", 
                children: [new TextRun("第四，电影感视频导演：把文字想法变成视觉样片。")] 
            }),
            new Paragraph({ 
                style: "SpokenText", 
                children: [new TextRun("第五，数字化资产打包：生成大家刚才看到的 H5 演示页。")] 
            }),

            new Paragraph({ text: "第四部分：总结收尾——做数字化履职的先行者（10 分钟）", heading: HeadingLevel.HEADING_1 }),
            
            new Paragraph({ text: "【结语：强弱文明论】", heading: HeadingLevel.HEADING_2 }),
            new Paragraph({ 
                style: "SpokenText", 
                children: [new TextRun("最后我想说，未来 AI 时代，一个国家、一个民族、甚至一个地区的强弱，主要指标就是全民的 AI 能力。")] 
            }),
            new Paragraph({ 
                style: "SpokenText", 
                children: [new TextRun("技术普惠不仅是个人的增收，更是国家文明竞争力的底座。")] 
            }),
            new Paragraph({ 
                style: "SpokenText", 
                children: [new TextRun({ text: "从‘优家’到‘乡村硅谷’，我们走了十二年。今天，我把这份力量交到各位委员手中，期待大家用 AI 讲好衢江故事，开启履职新纪元！", bold: true })] 
            }),
            new Paragraph({ 
                style: "SpokenText", 
                children: [new TextRun("谢谢大家！（深深鞠躬）")] 
            }),
        ]
    }]
});

Packer.toBuffer(doc).then((buffer) => {
    fs.writeFileSync("/Users/yanghui/Desktop/衢江区政协AI赋能培训教案_杨辉_20260417_顶级授课脚本.docx", buffer);
});
