const fs = require('fs');
const { Document, Packer, Paragraph, TextRun, HeadingLevel, AlignmentType, LevelFormat, Spacing } = require('docx');

const doc = new Document({
    styles: {
        default: {
            document: {
                run: {
                    font: "Arial",
                    size: 24,
                },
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
                id: "Quote",
                name: "Quote",
                basedOn: "Normal",
                run: { italics: true, color: "555555" },
                paragraph: { indent: { left: 720 }, spacing: { before: 120, after: 120 } }
            }
        ],
    },
    sections: [{
        children: [
            new Paragraph({
                text: "《AI 普惠与数字化履职：政协委员的“数字进化”之路》",
                heading: HeadingLevel.TITLE,
            }),
            new Paragraph({
                text: "专题培训完整授课脚本（即看即读版）",
                alignment: AlignmentType.CENTER,
            }),
            new Paragraph({
                children: [new TextRun({ text: "主讲人：杨辉", bold: true })],
                alignment: AlignmentType.CENTER,
            }),

            new Paragraph({ text: "第一部分：开篇——从“优家”到“乡村硅谷”（15 分钟）", heading: HeadingLevel.HEADING_1 }),
            
            new Paragraph({ text: "【开场白】", heading: HeadingLevel.HEADING_2 }),
            new Paragraph({ children: [new TextRun("（走上讲台，面带微笑）各位委员，大家好！今天非常荣幸能来到衢江区政协，和大家一起聊聊“AI”。提到 AI，很多人第一反应是实验室里的高科技，或者是大城市写字楼里的专利。但今天我想告诉大家：AI 不仅是冰冷的代码，它更是一种普惠的力量，是每一位政协委员数字化履职的‘超级外挂’。")] }),
            
            new Paragraph({ text: "【创业故事 1：YOU+ 的社会实验】", heading: HeadingLevel.HEADING_2 }),
            new Paragraph({ children: [new TextRun("在讲技术之前，我想先分享一段我的创业经历。十二年前，我们在北上广深创办了‘优家’（YOU+）国际青年公寓。当时我们的初心很简单——为在大城市打拼的年轻人解决‘居住尊严’。雷军先生只听了我 5 分钟的讲述，就决定投资一个亿。习大大、以及两届总理都曾亲临视察，甚至美国副国务卿访华都要来参观。为什么？因为它解决了社会痛点。")] }),
            
            new Paragraph({ text: "【创业故事 2：乡村硅谷的诞生】", heading: HeadingLevel.HEADING_2 }),
            new Paragraph({ children: [new TextRun("解决了‘住’，我开始思考‘工作 8 小时’的问题。我去硅谷考察 Google 和 Facebook，发现真正的创新需要自由的空气。回看国内，很多年轻人在格子间里忙碌，像在‘养鸡场’。于是，我回到了衢州，创办了‘乡村硅谷’。我们在东坪最偏远、最困难的岩层中，一锤一钎地凿出了这个科技社区。如果最困难的村庄能成，那全国都能成！")] }),
            
            new Paragraph({ text: "【旗帜理论：技术平权】", heading: HeadingLevel.HEADING_2 }),
            new Paragraph({ children: [new TextRun("在东坪，我们做了一个实验：57 岁的农民米兰，不懂英语、不懂电脑，通过我们的 AI 培训，仅用 4 天时间就独立开发出了农家乐网站。这就是我坚信的‘技术平权’。AI 打破了阶层垄断，让每一个人都能调用顶级智力。")] }),

            new Paragraph({ text: "第二部分：通识篇——AI 的“超级心法”（20 分钟）", heading: HeadingLevel.HEADING_1 }),
            
            new Paragraph({ text: "【AI 的本质：副驾驶】", heading: HeadingLevel.HEADING_2 }),
            new Paragraph({ children: [new TextRun("各位委员，AI 不再是一个简单的搜索引擎，它是具备逻辑推理能力的‘副驾驶’。当你撰写社情民意、打磨提案时，它就坐在你身边。")] }),
            
            new Paragraph({ text: "【超级公式：凡人变超人】", heading: HeadingLevel.HEADING_2 }),
            new Paragraph({ children: [new TextRun("想让 AI 听话，请记住这个公式：角色 + 场景 + 目标 + 全链路闭环。不要只说‘帮我写个提案’，而要说：‘你现在是高级政协幕僚（角色），我要调研衢江养老（场景），请帮我写一份建议（目标），并帮我设计一个示意图（闭环）。’这就是‘一人成军’。")] }),
            
            new Paragraph({ text: "【五字诀：小、易、快、轻、灵】", heading: HeadingLevel.HEADING_2 }),
            new Paragraph({ children: [new TextRun("这就是数字化生存的逻辑。主体要‘小’，入门要‘易’，反馈要‘快’，成本要‘轻’，生存要‘灵’。")] }),

            new Paragraph({ text: "第三部分：实操一——AI“数字制片人”视觉赋能（25 分钟）", heading: HeadingLevel.HEADING_1 }),
            
            new Paragraph({ text: "【为什么要用视频？】", heading: HeadingLevel.HEADING_2 }),
            new Paragraph({ children: [new TextRun("（指向大屏幕）以前我们的提案是平面的文字。今天，我带大家进入‘视觉工业化’时代。通过 AI，我们可以把一段话直接变成 4K 电影感的短片。")] }),
            
            new Paragraph({ text: "【全链路操作指南】", heading: HeadingLevel.HEADING_2 }),
            new Paragraph({ children: [new TextRun("1. 创意脚本：输入你的想法，AI 自动生成分镜头。")] }),
            new Paragraph({ children: [new TextRun("2. 画面生成：调用可灵（Kling）等模型，生成 4K 视觉。")] }),
            new Paragraph({ children: [new TextRun("3. H5 合成：我会为大家生成一个网页播放器。它采用‘本地引用模式’，直接调用原片，保证电影级画质。")] }),

            new Paragraph({ text: "第四部分：实操二——AI 全链路提案赋能（20 分钟）", heading: HeadingLevel.HEADING_1 }),
            
            new Paragraph({ text: "【什么是全链路赋能？】", heading: HeadingLevel.HEADING_2 }),
            new Paragraph({ children: [new TextRun("这是我为大家打造的‘指挥官式’技能。它包含五个模块：")] }),
            new Paragraph({ children: [new TextRun("• 政策审计：让你的提案不跑偏。")] }),
            new Paragraph({ children: [new TextRun("• 数据仿真：让你的建议更具说服力。")] }),
            new Paragraph({ children: [new TextRun("• IP 生成：现场为提案设计专属视觉形象。")] }),
            new Paragraph({ children: [new TextRun("• 视频导演：让方案‘活’起来。")] }),
            new Paragraph({ children: [new TextRun("• 资产打包：生成可交互的展示页面。")] }),
            
            new Paragraph({ text: "【案例演示：姑蔑古国】", heading: HeadingLevel.HEADING_2 }),
            new Paragraph({ children: [new TextRun("大家请看闻婷委员这份关于‘姑蔑古国’的初稿。我们输入指令：‘请执行 AI 全链路赋能’。瞬间，它完成了从文字润色到视频样片生成的全过程。")] }),

            new Paragraph({ text: "第五部分：总结收尾——开启数字化履职新纪元（10 分钟）", heading: HeadingLevel.HEADING_1 }),
            
            new Paragraph({ text: "【履职新常态】", heading: HeadingLevel.HEADING_2 }),
            new Paragraph({ children: [new TextRun("最后提两点：一是安全，涉及未公开数据绝不输入 AI；二是主体，AI 是副驾驶，委员才是主驾驶。")] }),
            
            new Paragraph({ text: "【结语】", heading: HeadingLevel.HEADING_2 }),
            new Paragraph({ children: [new TextRun("我们正在打造中国县域 AI 普惠的第一样本。期待大家从写好第一份 AI 辅助提案开始，用技术讲好衢江故事。谢谢大家！（鞠躬致意）")] }),
        ]
    }]
});

Packer.toBuffer(doc).then((buffer) => {
    fs.writeFileSync("/Users/yanghui/Desktop/衢江区政协AI赋能培训教案_杨辉_20260417_完整口播版.docx", buffer);
});
