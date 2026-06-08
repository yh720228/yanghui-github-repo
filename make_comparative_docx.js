const fs = require("fs");
const { Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell, WidthType, HeadingLevel, AlignmentType, BorderStyle } = require("docx");

const doc = new Document({
    styles: {
        default: {
            document: {
                run: { font: "Microsoft YaHei", size: 22 }
            }
        },
        paragraphStyles: [
            { id: "Heading1", name: "Heading 1", basedOn: "Normal", next: "Normal", run: { size: 32, bold: true }, paragraph: { spacing: { before: 240, after: 120 }, alignment: AlignmentType.CENTER } },
            { id: "Heading2", name: "Heading 2", basedOn: "Normal", next: "Normal", run: { size: 26, bold: true }, paragraph: { spacing: { before: 180, after: 120 } } },
        ]
    },
    sections: [{
        children: [
            new Paragraph({ text: "关于“乡村硅谷”项目股权纠纷处置方案的建议", heading: HeadingLevel.HEADING_1 }),
            new Paragraph({ text: "一、 方案深度对比分析", heading: HeadingLevel.HEADING_2 }),
            new Table({
                width: { size: 100, type: WidthType.PERCENTAGE },
                rows: [
                    new TableRow({
                        children: [
                            new TableCell({ children: [new Paragraph({ text: "比较维度", children: [new TextRun({ text: "", bold: true })], alignment: AlignmentType.CENTER })], shading: { fill: "F2F2F2" } }),
                            new TableCell({ children: [new Paragraph({ text: "方案 A：股权收购（原路径）", children: [new TextRun({ text: "", bold: true })], alignment: AlignmentType.CENTER })], shading: { fill: "F2F2F2" } }),
                            new TableCell({ children: [new Paragraph({ text: "方案 B：因违约退股/撤资（建议路径）", children: [new TextRun({ text: "", bold: true })], alignment: AlignmentType.CENTER })], shading: { fill: "F2F2F2" } }),
                        ],
                    }),
                    new TableRow({
                        children: [
                            new TableCell({ children: [new Paragraph({ text: "法律属性", alignment: AlignmentType.CENTER })] }),
                            new TableCell({ children: [new Paragraph({ text: "商业交易（高合规风险）" })] }),
                            new TableCell({ children: [new Paragraph({ text: "合同纠纷处置/法律止损" })] }),
                        ],
                    }),
                    new TableRow({
                        children: [
                            new TableCell({ children: [new Paragraph({ text: "审计重点", alignment: AlignmentType.CENTER })] }),
                            new TableCell({ children: [new Paragraph({ text: "回溯式管理颗粒度合规性（核心障碍）" })] }),
                            new TableCell({ children: [new Paragraph({ text: "合同违约事实认定（基础设施/资金到位）" })] }),
                        ],
                    }),
                    new TableRow({
                        children: [
                            new TableCell({ children: [new Paragraph({ text: "领导责任", alignment: AlignmentType.CENTER })] }),
                            new TableCell({ children: [new Paragraph({ text: "需对历史管理瑕疵负责（易被追责）" })] }),
                            new TableCell({ children: [new Paragraph({ text: "解决历史违约遗留问题（安全避险）" })] }),
                        ],
                    }),
                    new TableRow({
                        children: [
                            new TableCell({ children: [new Paragraph({ text: "推进效率", alignment: AlignmentType.CENTER })] }),
                            new TableCell({ children: [new Paragraph({ text: "停滞不前（管理细节无法对齐）" })] }),
                            new TableCell({ children: [new Paragraph({ text: "快速闭环（违约事实清楚即可决策）" })] }),
                        ],
                    }),
                    new TableRow({
                        children: [
                            new TableCell({ children: [new Paragraph({ text: "价值对价", alignment: AlignmentType.CENTER })] }),
                            new TableCell({ children: [new Paragraph({ text: "受限于净资产评估（无法回收本金）" })] }),
                            new TableCell({ children: [new Paragraph({ text: "返还原始出资款（作为违约补偿基数）" })] }),
                        ],
                    }),
                ],
            }),
            new Paragraph({ text: "" }),
            new Paragraph({ text: "二、 核心矛盾分析：管理颗粒度的“时空错配”", heading: HeadingLevel.HEADING_2 }),
            new Paragraph({
                children: [
                    new TextRun({ text: "1. 初始授权与现状要求的背离：", bold: true }),
                    new TextRun("合资合同（3.1.1条）明确约定“甲方认可并委托乙方按其经营风格进行管理”，因此项目前期采用了高效灵活的民企管理颗粒度。现要求回溯还原至国企颗粒度，属于合同基础的实质性变更。")
                ],
                spacing: { before: 120 }
            }),
            new Paragraph({
                children: [
                    new TextRun({ text: "2. 客观上的“不可执行性”：", bold: true }),
                    new TextRun("要求在审计视角下将三年前的灵活管理动作完全“抹平”至当前的国企刚性标准，在现实操作中不具备可行性。")
                ],
                spacing: { before: 120 }
            }),
            new Paragraph({
                children: [
                    new TextRun({ text: "3. 后续潜在的审计隐患：", bold: true }),
                    new TextRun("若强行进行收购，由于管理颗粒度差异无法真正对齐，极易导致后续审计结论出现合规性瑕疵或历史责任遗留，对现任决策领导存在潜在的纪律风险。")
                ],
                spacing: { before: 120 }
            }),
            new Paragraph({
                children: [
                    new TextRun({ text: "结论：", bold: true }),
                    new TextRun("变“股权收购”为“违约退出”，是绕开“管理颗粒度错配”陷阱、保障国有资产安全及项目快速盘活的唯一合规路径。")
                ],
                spacing: { before: 240 }
            }),
            new Paragraph({ text: "报告提交单位：广州自我选择商业管理有限公司", alignment: AlignmentType.RIGHT, spacing: { before: 400 } }),
            new Paragraph({ text: "日期：2026年5月21日", alignment: AlignmentType.RIGHT })
        ]
    }]
});

Packer.toBuffer(doc).then(buffer => {
    fs.writeFileSync("/Users/yanghui/Desktop/乡村硅谷股权纠纷处置方案建议(对比版).docx", buffer);
});
