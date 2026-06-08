const fs = require('fs');
const { Document, Packer, Paragraph, TextRun, HeadingLevel, Table, TableRow, TableCell, BorderStyle, WidthType, ShadingType, VerticalAlign, AlignmentType } = require('docx');

const doc = new Document({
    styles: {
        default: {
            document: {
                run: { font: "Arial", size: 22 }
            }
        }
    },
    sections: [{
        properties: {},
        children: [
            // Title
            new Paragraph({
                text: "Business Event Handbook Template 🚧",
                heading: HeadingLevel.HEADING_1,
                alignment: AlignmentType.CENTER,
                spacing: { after: 400 }
            }),

            // Section 1: Event Info Section (Icon + Label)
            new Paragraph({
                text: "1. Event Info 📌",
                heading: HeadingLevel.HEADING_2,
                spacing: { before: 200, after: 100 }
            }),
            new Paragraph({
                children: [
                    new TextRun({ text: "📌 日期：", bold: true }),
                    new TextRun({ text: "[请输入日期]" })
                ],
                spacing: { after: 120 }
            }),
            new Paragraph({
                children: [
                    new TextRun({ text: "📍 地点：", bold: true }),
                    new TextRun({ text: "[请输入地点]" })
                ],
                spacing: { after: 120 }
            }),
            new Paragraph({
                children: [
                    new TextRun({ text: "👥 人数：", bold: true }),
                    new TextRun({ text: "[请输入预计人数]" })
                ],
                spacing: { after: 120 }
            }),
            new Paragraph({
                children: [
                    new TextRun({ text: "🌐 形式：", bold: true }),
                    new TextRun({ text: "[请输入直播/同传/翻译等要求]" })
                ],
                spacing: { after: 200 }
            }),

            // Section 2: Execution Calendar (Table)
            new Paragraph({
                text: "2. Execution Calendar ⌚",
                heading: HeadingLevel.HEADING_2,
                spacing: { before: 300, after: 150 }
            }),
            createTable([
                ["日期 (Date)", "阶段 (Phase)", "核心任务 (Core Task)"],
                ["[Date]", "[Phase]", "[Task]"],
                ["[Date]", "[Phase]", "[Task]"]
            ]),

            // Section 3: Day-of Flow / Detailed Execution Schedule
            new Paragraph({
                text: "3. Detailed Execution Schedule 📅",
                heading: HeadingLevel.HEADING_2,
                spacing: { before: 300, after: 150 }
            }),
            createTable([
                ["日期 (Date)", "任务 (Task)", "开始 (Start)", "结束 (End)", "地点 (Location)", "细节 (Detail)", "负责人 (PIC)"],
                ["[Date]", "[Task]", "09:00", "10:00", "[Loc]", "[Detail]", "[Name]"],
                ["[Date]", "[Task]", "10:00", "11:00", "[Loc]", "[Detail]", "[Name]"]
            ]),

            // Section 4: Staffing Table
            new Paragraph({
                text: "4. Staffing Table 👥",
                heading: HeadingLevel.HEADING_2,
                spacing: { before: 300, after: 150 }
            }),
            createTable([
                ["部门 (Department)", "职责 (Responsibility)", "负责人 (PIC)"],
                ["[Dept]", "[Responsibility]", "[Name]"],
                ["[Dept]", "[Responsibility]", "[Name]"]
            ]),

            // Section 5: Product/Equipment Lists
            new Paragraph({
                text: "5. Product/Equipment Lists 🛠️",
                heading: HeadingLevel.HEADING_2,
                spacing: { before: 300, after: 150 }
            }),
            createTable([
                ["物料名称 (Item Name)", "规格/要求 (Specs)", "数量 (Qty)"],
                ["[Item]", "[Specs]", "[Qty]"],
                ["[Item]", "[Specs]", "[Qty]"]
            ]),
        ]
    }]
});

function createTable(data) {
    const border = { style: BorderStyle.SINGLE, size: 2, color: "000000" };
    return new Table({
        width: { size: 100, type: WidthType.PERCENTAGE },
        rows: data.map((row, rowIndex) => new TableRow({
            children: row.map(cellText => new TableCell({
                borders: { top: border, bottom: border, left: border, right: border },
                shading: rowIndex === 0 ? { fill: "D9D9D9", type: ShadingType.CLEAR } : undefined,
                children: [new Paragraph({
                    children: [new TextRun({ text: cellText, bold: rowIndex === 0 })],
                    alignment: AlignmentType.CENTER
                })],
                verticalAlign: VerticalAlign.CENTER,
                margins: { top: 100, bottom: 100, left: 100, right: 100 }
            }))
        }))
    });
}

Packer.toBuffer(doc).then(buffer => {
    fs.writeFileSync('/Users/yanghui/.accio/accounts/7083156762/agents/DID-F456DA-2B0D4C/project/Business_Event_Handbook_Template.docx', buffer);
    console.log('Template created successfully.');
});
