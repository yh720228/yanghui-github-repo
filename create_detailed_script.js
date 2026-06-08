const { Document, Packer, Paragraph, TextRun, AlignmentType, HeadingLevel, LevelFormat, Table, TableRow, TableCell, WidthType, BorderStyle, ShadingType, VerticalAlign, PageBreak } = require('docx');
const fs = require('fs');

const doc = new Document({
    styles: {
        default: {
            document: {
                run: {
                    font: "Arial",
                    size: 22,
                },
            },
        },
        paragraphStyles: [
            {
                id: "Title",
                name: "Title",
                basedOn: "Normal",
                run: { size: 48, bold: true, color: "000000", font: "Arial" },
                paragraph: { spacing: { before: 240, after: 120 }, alignment: AlignmentType.CENTER }
            },
            {
                id: "Heading1",
                name: "Heading 1",
                basedOn: "Normal",
                next: "Normal",
                quickFormat: true,
                run: { size: 36, bold: true, color: "1A3A5C", font: "Arial" },
                paragraph: { spacing: { before: 300, after: 150 }, outlineLevel: 0, border: { bottom: { color: "D4A017", space: 4, style: BorderStyle.SINGLE, size: 12 } } }
            },
            {
                id: "Heading2",
                name: "Heading 2",
                basedOn: "Normal",
                next: "Normal",
                quickFormat: true,
                run: { size: 28, bold: true, color: "2E5077", font: "Arial" },
                paragraph: { spacing: { before: 200, after: 100 }, outlineLevel: 1 }
            },
            {
                id: "Script",
                name: "Script",
                basedOn: "Normal",
                run: { color: "333333", italic: false },
                paragraph: { spacing: { before: 100, after: 100 }, indent: { left: 240 } }
            },
            {
                id: "SpeakerNote",
                name: "Speaker Note",
                basedOn: "Normal",
                run: { color: "7F8C8D", italic: true, size: 20 },
                paragraph: { spacing: { before: 60, after: 60 }, indent: { left: 480 } }
            }
        ],
    },
    sections: [{
        properties: {
            page: {
                margin: { top: 1440, right: 1440, bottom: 1440, left: 1440 },
            }
        },
        children: [
            new Paragraph({ heading: HeadingLevel.TITLE, children: [new TextRun("手搓“政务幕僚”：衢江区领导干部AI技能提升课")] }),
            new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "—— 详细教学脚本（教案） ——", bold: true, color: "D4A017" })] }),
            new Paragraph({ spacing: { before: 400 } }),

            new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("开场：时代破局与自我定位 (5-8分钟)")] }),
            
            new Paragraph({ style: "Script", children: [new TextRun("【开场白】")] }),
            new Paragraph({ style: "Script", children: [new TextRun("“各位领导，大家好。欢迎来到今天的专项培训。在开始之前，我想请大家先在脑子里过一下：您平均每天要审阅多少份材料？要参加多少个协调会？每年又要起草或者把关多少份政府文件、调研报告和讲话稿？”")] }),
            new Paragraph({ style: "Script", children: [new TextRun("“如果您感觉到忙，感觉到智力带宽不够用，这很正常。因为我们正处在一个人类历史上最伟大的技术革命转折点。黄奇帆老先生曾提出过AI的‘五层基础设施’框架：从底层的芯片到最顶层的能源电力。但对于我们在座的每一位政务干部来说，最核心的问题只有两个：第一，国家在下一个文明周期里的战略位置在哪？第二，也是和各位最切身相关的——我们在下一个文明周期里的‘个体位置’在哪？”")] }),
            
            new Paragraph({ style: "SpeakerNote", children: [new TextRun("（此处停顿，环视全场，建立紧迫感）")] }),
            
            new Paragraph({ style: "Script", children: [new TextRun("“今天，我们不聊虚的技术，我们只聊实战。我要带着大家，在接下来的一个小时里，利用 Accio Work 这个工具，亲手搓一个懂政务、懂衢江、更懂您的‘政务幕僚’。下课的时候，这个幕僚您直接带走，明天上班就能帮您写稿子。”")] }),

            new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("模块二：OPC通识——一个人顶一支团队 (15分钟)")] }),
            
            new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("1. 什么是OPC？")] }),
            new Paragraph({ style: "Script", children: [new TextRun("“大家可能听说过OPC，也就是 One Person Company，‘一人公司’。但请注意，我定义的OPC不仅仅是商业概念，它更是一种个体借助AI构建的‘专属数字组织能力’。无论您是创业者、科研人员，还是咱们政务系统的领导干部，只要您学会了用AI武装自己，您就是一个OPC。它的核心就在于：打破工业时代的规模逻辑，实现个体能力的杠杆式放大。”")] }),

            new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("2. OPC 的五字诀：小、易、快、轻、灵")] }),
            new Paragraph({ style: "Script", children: [new TextRun("“如何做一名合格的政务型OPC？请记住我总结的这五个字：”")] }),
            new Paragraph({ style: "Script", children: [new TextRun({ text: "• 小：", bold: true }), new TextRun("原子化。我们不需要庞大的科室，一个懂AI的干部就是一个完整的治理单元。")] }),
            new Paragraph({ style: "Script", children: [new TextRun({ text: "• 易：", bold: true }), new TextRun("平权化。这是最重要的！以前调动数字能力需要懂编程、懂算法，现在只要您会说话，会用自然语言下指令，AI就能为您所用。")] }),
            new Paragraph({ style: "Script", children: [new TextRun({ text: "• 快：", bold: true }), new TextRun("敏捷化。原来的调研报告要写一周，现在有了AI辅助，起草初稿只需要几分钟，您的精力可以放在决策和审定上。")] }),
            new Paragraph({ style: "Script", children: [new TextRun({ text: "• 轻：", bold: true }), new TextRun("虚拟化。AI是您的虚拟秘书，不需要增编，不需要办公室，24小时在线。")] }),
            new Paragraph({ style: "Script", children: [new TextRun({ text: "• 灵：", bold: true }), new TextRun("柔性化。今天它帮您写农业招商，明天它帮您分析信访数据，随时随地切换身份。”")] }),

            new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("模块三：政务OPC——从商业逻辑到治理增效 (15分钟)")] }),
            
            new Paragraph({ style: "Script", children: [new TextRun("“很多领导可能会问：‘杨老师，OPC在商业上能赚钱，在政务上能干啥？’我帮大家总结了政务幕僚的六大‘杀手级’应用场景，大家可以看看对不对位：”")] }),
            
            new Paragraph({ style: "Script", children: [new TextRun({ text: "1. 讲话稿起草：", bold: true }), new TextRun("不要再对着空白文档发愁了。输入您的施政想法和上级要求，AI瞬间就能给出严谨、务实、有高度的提纲和初稿。")] }),
            new Paragraph({ style: "Script", children: [new TextRun({ text: "2. 政策研究分析：", bold: true }), new TextRun("想知道省里新出的政策和我们衢江现有的政策有哪些重合、哪些差异？把百份文件扔给AI，它一分钟给您出对比报告，甚至还能帮您挖掘出衢江的政策增量空间。")] }),
            new Paragraph({ style: "Script", children: [new TextRun({ text: "3. 信访问题分析：", bold: true }), new TextRun("大数据的魅力不在于大，而在于‘懂’。AI能从海量的群众诉求中，精准归类，关联政策依据，为您提供处置建议。")] }),
            new Paragraph({ style: "Script", children: [new TextRun({ text: "4. 调研报告撰写：", bold: true }), new TextRun("下基层调研回来，数据是乱的，素材是碎的。AI帮您提炼核心问题，聚焦痛点，并根据行业案例给出对策建议。”")] }),

            new Paragraph({ style: "SpeakerNote", children: [new TextRun("（展示一个真实的政务AI写作对比案例，让台下看到效率的提升）")] }),

            new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("模块四：手搓实战——现场打造“政务幕僚” (35分钟)")] }),
            
            new Paragraph({ style: "Script", children: [new TextRun("“好，理论讲完，现在请大家拿起手机或打开电脑，我们进入实战。我们要通过 SOUL、MEMORY、SKILLS 三大步，把您的 AI 幕僚‘造’出来。”")] }),

            new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("步骤一：SOUL（定义身份）")] }),
            new Paragraph({ style: "Script", children: [new TextRun("“首先，我们要给AI一个灵魂。在 Accio Work 的系统提示词里，我们要输入一段话。请大家跟着我念，边念边改：‘你是某某领导（写您的名字）的专属政务幕僚，主要职责是协助某某单位（写您的部门）的决策辅助。你的风格是严谨、务实、字句精炼，严禁出现空话大话。’这就给它定下了岗位的‘基调’。”")] }),

            new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("步骤二：MEMORY（注入记忆）")] }),
            new Paragraph({ style: "Script", children: [new TextRun("“现在，这个AI虽然懂政务，但它还不懂衢江。我们需要把记忆‘喂’给它。请大家在‘知识库’或‘记忆’模块，上传三类文档：”")] }),
            new Paragraph({ style: "Script", children: [new TextRun("“第一，衢江区的最新区情介绍和政府工作报告。第二，您所在单位的年度重点目标和职责边界。第三，也是最有个性的——把您以前觉得写得比较满意的几篇材料传上去。告诉AI：‘这就是我喜欢的风格，以后按这个路子写。’这就是AI的‘个性化定制’。”")] }),

            new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("步骤三：SKILLS（开启技能）")] }),
            new Paragraph({ style: "Script", children: [new TextRun("“最后，开启它的行动能力。勾选‘联网搜索’，让它能搜到今早的新闻；勾选‘读文件’，让它能读PDF；勾选‘Word生成’，让它直接出公文格式的文件。现在，您的幕僚已经具备了手脚。”")] }),

            new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("步骤四：首次对话测试")] }),
            new Paragraph({ style: "Script", children: [new TextRun("“现在，大家试着给它下第一个指令。请注意我的公式：‘背景 + 任务 + 要求’。例如：‘背景：我下周要在招商引资动员会上发言。任务：请结合刚才我上传的衢江区情记忆，起草一份5分钟的讲话提纲。要求：要有四个层级，重点突出数字经济，风格要激昂。’大家试试看，AI 给出的结果是不是比您预想的要好？”")] }),

            new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("模块五：安全、规范与结语 (5-10分钟)")] }),
            
            new Paragraph({ style: "Script", children: [new TextRun("“最后，我必须强调安全。用AI有‘三不准’：不准输入涉密敏感信息；不准在未复核的情况下直接发文；不准完全依赖AI的逻辑。AI是参谋，您是主官，主官永远要对决策负责。”")] }),
            new Paragraph({ style: "Script", children: [new TextRun("“衢江区这块土地，有着深厚的底蕴，也有着创新的基因。我希望每一位领导干部都能成为政务OPC的实践者。治理经验乘以AI辅助，您就是这个时代的‘超级干部’。今天的课到此结束，感谢各位，您的‘政务幕僚’已经在 Accio Work 里等您回去共同战斗了！”")] }),

            new Paragraph({ children: [new PageBreak()] }),
            new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("附录：实战指令集（可直接给学员参考）")] }),
            new Paragraph({ style: "Script", children: [new TextRun({ text: "• 材料缩减：", bold: true }), new TextRun("‘这篇汇报太长了，请保留核心数据和观点，压缩到500字以内，保持公文语感。’")] }),
            new Paragraph({ style: "Script", children: [new TextRun({ text: "• 政策比对：", bold: true }), new TextRun("‘请比对附件中省里的意见和市里的实施方案，列出三点我们衢江需要重点关注的差异性举措。’")] }),
            new Paragraph({ style: "Script", children: [new TextRun({ text: "• 逻辑梳理：", bold: true }), new TextRun("‘关于优化营商环境，我有三个零散想法：一、窗口服务；二、政策兑现；三、要素保障。请帮我扩充成逻辑严密的实施计划框架。’")] }),
        ]
    }]
});

Packer.toBuffer(doc).then((buffer) => {
    fs.writeFileSync("/Users/yanghui/Desktop/“教案”.docx", buffer);
    console.log("详细教案已生成并保存到桌面。");
});
