const { Document, Packer, Paragraph, TextRun, AlignmentType, HeadingLevel, LevelFormat, Table, TableRow, TableCell, WidthType, BorderStyle, ShadingType, VerticalAlign, PageBreak, UnderlineType } = require('docx');
const fs = require('fs');

const doc = new Document({
    styles: {
        default: {
            document: {
                run: { font: "Arial", size: 22, color: "333333" },
            },
        },
        paragraphStyles: [
            {
                id: "Title",
                name: "Title",
                basedOn: "Normal",
                run: { size: 52, bold: true, color: "1A3A5C", font: "Arial" },
                paragraph: { spacing: { before: 400, after: 200 }, alignment: AlignmentType.CENTER }
            },
            {
                id: "Heading1",
                name: "Heading 1",
                basedOn: "Normal",
                next: "Normal",
                quickFormat: true,
                run: { size: 36, bold: true, color: "1A3A5C", font: "Arial" },
                paragraph: { 
                    spacing: { before: 400, after: 200 }, 
                    outlineLevel: 0, 
                    border: { bottom: { color: "D4A017", space: 6, style: BorderStyle.SINGLE, size: 18 } } 
                }
            },
            {
                id: "Heading2",
                name: "Heading 2",
                basedOn: "Normal",
                next: "Normal",
                quickFormat: true,
                run: { size: 30, bold: true, color: "2E5077", font: "Arial" },
                paragraph: { spacing: { before: 240, after: 120 }, outlineLevel: 1 }
            },
            {
                id: "Script",
                name: "Script",
                basedOn: "Normal",
                run: { color: "000000", size: 24 },
                paragraph: { spacing: { before: 120, after: 120 }, indent: { left: 240 }, lineSpacing: { line: 360 } }
            },
            {
                id: "SpeakerNote",
                name: "Speaker Note",
                basedOn: "Normal",
                run: { color: "D4A017", italic: true, size: 20, bold: true },
                paragraph: { spacing: { before: 100, after: 100 }, indent: { left: 480 } }
            },
            {
                id: "CoreConcept",
                name: "Core Concept",
                basedOn: "Normal",
                run: { color: "C0392B", bold: true, size: 26 },
                paragraph: { spacing: { before: 150, after: 150 }, alignment: AlignmentType.LEFT, shading: { fill: "FDF2F2", type: ShadingType.CLEAR } }
            }
        ],
    },
    sections: [{
        properties: {
            page: { margin: { top: 1440, right: 1440, bottom: 1440, left: 1440 } }
        },
        children: [
            new Paragraph({ heading: HeadingLevel.TITLE, children: [new TextRun("【震动人心】手搓“政务幕僚”")] }),
            new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "—— 衢江区领导干部 AI 革命与 OPC 范式进阶教案 ——", bold: true, size: 28, color: "D4A017" })] }),
            new Paragraph({ spacing: { before: 400 } }),

            new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("第一章：文明的回响——我们在历史的哪一页？(8分钟)")] }),
            
            new Paragraph({ style: "SpeakerNote", children: [new TextRun("（灯光调暗，全场静默，开场即暴击）")] }),
            
            new Paragraph({ style: "Script", children: [new TextRun("“各位领导，在课程开始前，我请大家看一张图（示意PPT上的AI算力增长曲线）。很多人觉得AI只是一个写文案的工具，或者是一个更聪明的搜索引擎。但我今天想告诉大家：”")] }),
            
            new Paragraph({ style: "CoreConcept", children: [new TextRun("“AI 不是一次工具升级，它是人类历史上最伟大的一次生产力大爆炸。旧世界的门正在缓缓关闭，新文明的入场券已经摆在桌上。”")] }),
            
            new Paragraph({ style: "Script", children: [new TextRun("“黄奇帆老先生曾说AI有五层基础设施，但在我看来，对咱们政务干部来说，AI只有一层：”")] }),
            new Paragraph({ style: "Script", children: [new TextRun({ text: "“它是你的‘智力杠杆’。我们衢江区的每一位干部，每天都要在浩如烟海的文件、复杂的民生矛盾和紧迫的发展任务中寻找最优解。过去，我们靠‘加人’、‘加班’、‘加意志力’；今天，我们要靠‘加算力’。”", bold: true })] }),
            
            new Paragraph({ style: "Script", children: [new TextRun("“所以，今天我不是来教大家用软件的，我是来帮大家‘找位’的。在这个新技术文明周期里，如果您还停留在‘肉身搏斗’，您将被时代海啸瞬间抹去；如果您学会了‘机甲合体’，您就是未来的超级政务专家。”")] }),

            new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("第二章：OPC 生产力革命——五个字重塑你的职业基因 (15分钟)")] }),
            
            new Paragraph({ style: "Script", children: [new TextRun("“接下来，我要分享我研究多年的核心理论：OPC（One Person Company）。在商业界，这叫一人公司；在政务界，这叫”"), new TextRun({ text: "‘个体数字组织能力通用范式’", bold: true, color: "C0392B" }), new TextRun("。”")] }),
            
            new Paragraph({ style: "Script", children: [new TextRun("“不要觉得你是科长、是局长，你就不需要OPC。恰恰相反，越是精英，越需要构建自己的数字帝国。请记住我的五个字，这五个字将彻底改写您的工作方式：”")] }),

            new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("1. 小 (Small)：原子化主权")] }),
            new Paragraph({ style: "Script", children: [new TextRun("“我们要打破‘规模产生效益’的迷思。在AI时代，一个人的颗粒度，就是一个科室甚至一个局的功能边界。如果您能用AI协同完成起草、审核、调研全流程，您一个人就是一支军队。”")] }),

            new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("2. 易 (Easy)：技术平权")] }),
            new Paragraph({ style: "Script", children: [new TextRun("“这是最震动人心的一点：AI 抹平了权力和技术的鸿沟。以前我们要调动数据，需要写申请、找信息科、找外包公司；现在，您只需要用自然语言跟您的‘幕僚’对话。如果您会说话，您就会编程；如果您有治理想法，AI 就能帮您实现。这就是”"), new TextRun({ text: "‘技术普惠’", bold: true, underline: { type: UnderlineType.SINGLE } }), new TextRun("。”")] }),

            new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("3. 快 (Fast)：敏捷决策")] }),
            new Paragraph({ style: "Script", children: [new TextRun("“天下武功，唯快不破。原来我们要出一份高质量的招商方案，调研、讨论、修稿，起码一周。现在，利用 AI 瞬间比对全国政策，锁定我区优势，初稿 30 分钟出炉。这节省下来的时间，是让您去思考更深层次的战略，而不是死磕文字。”")] }),

            new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("4. 轻 (Light)：虚拟组织")] }),
            new Paragraph({ style: "Script", children: [new TextRun("“告别繁重的行政成本。AI 是您的编外团队，它不占编制，不需要办公室，不需要社保，但它拥有全世界最顶尖的知识储备。这就是‘轻量化生存’。”")] }),

            new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("5. 灵 (Agile)：液态柔性")] }),
            new Paragraph({ style: "Script", children: [new TextRun("“政务工作瞬息万变。AI 幕僚像‘液态’一样可以渗透进任何领域。早晨它是你的统计专家，中午它是你的信访参谋，下午它是你的公文润色师。这种极高的灵活性，是任何传统组织都无法比拟的。”")] }),

            new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("第三章：政务幕僚的觉醒——实战手搓 Accio Work (30分钟)")] }),
            
            new Paragraph({ style: "SpeakerNote", children: [new TextRun("（学员操作环节，讲师下场指导，话术需极具感召力）")] }),
            
            new Paragraph({ style: "Script", children: [new TextRun("“好，光说不练假把式。现在，请大家进入 Accio Work。我们要开始赋予这个 AI 真正的灵魂。”")] }),

            new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("第一步：灵魂注入 (SOUL)")] }),
            new Paragraph({ style: "Script", children: [new TextRun("“在‘身份定义’栏，不要只写‘你是个助手’。那太廉价了。你要写：‘你是衢江区政府的首席战略分析官，你拥有北大法律系的思维和老县长的工作经验，你的每一个字都要经得起审计和督查。’给它一个”"), new TextRun({ text: "‘高自尊’的设定", bold: true }), new TextRun("，它给你的回馈才会是专家级的。”")] }),

            new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("第二步：记忆觉醒 (MEMORY)")] }),
            new Paragraph({ style: "Script", children: [new TextRun("“现在，请把自己最‘压箱底’的数据、那些最成功的调研报告传上去。AI 现在的状态是‘博而不精’，您的记忆就是它的‘定海神针’。一旦它读懂了衢江的 1748 平方公里，读懂了您的施政风格，它就是世界上最了解您的那个人。”")] }),

            new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("第三步：技能全开 (SKILLS)")] }),
            new Paragraph({ style: "Script", children: [new TextRun("“打开联网搜索，让它能感知到今早 8 点省里最新的文件精神；打开本地文件读写，让它能瞬间整理出您几百页的档案资料。现在，您的‘机甲’已经组装完毕，请发出第一声‘咆哮’。”")] }),

            new Paragraph({ style: "SpeakerNote", children: [new TextRun("（引导学员输入那个‘震动人心’的指令：‘请帮我从我区优势出发，用最辛辣、最务实的角度，给某某重大项目写一封不卑不亢的争取信。’）")] }),

            new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("第四章：从 0 到 1 的战胜自我 (7分钟)")] }),
            
            new Paragraph({ style: "Script", children: [new TextRun("“课程最后，我想聊聊心态。我提出过”"), new TextRun({ text: "‘战胜自我论’", bold: true, color: "C0392B" }), new TextRun("：AI 给我们带来的本质价值，是帮助我们战胜昨天的自己。如果您用 AI 每月增收几百块，或者每天早下班一小时，您就已经在战胜自我的路上了。”")] }),
            
            new Paragraph({ style: "Script", children: [new TextRun("“对于我们衢江的领导干部，AI 是您的武器。我们要实现的不仅是个人工作的减负，更是整个政务系统的”"), new TextRun({ text: "‘升维打击’", bold: true }), new TextRun("。当全省甚至全国都在用传统方式办公时，您手里的那部‘政务幕僚’，就是您的先发优势。”")] }),

            new Paragraph({ style: "CoreConcept", children: [new TextRun("“治理经验 × AI 辅助 = 超级干部。各位领导，新文明的大门已经推开，请带着您的幕僚，昂首走进去！”")] }),

            new Paragraph({ style: "SpeakerNote", children: [new TextRun("（全场掌声，教案结束）")] }),
        ]
    }]
});

Packer.toBuffer(doc).then((buffer) => {
    fs.writeFileSync("/Users/yanghui/Desktop/“教案”.docx", buffer);
    console.log("震动人心的详细教案已生成并保存到桌面。");
});
