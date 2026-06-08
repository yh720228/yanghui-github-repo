const { Document, Packer, Paragraph, TextRun, HeadingLevel, AlignmentType } = require('docx');
const fs = require('fs');

const doc = new Document({
    styles: {
        default: {
            document: {
                run: { font: "Arial", size: 24 },
            },
        },
    },
    sections: [{
        children: [
            new Paragraph({
                text: "AI 顾问咨询服务合同",
                heading: HeadingLevel.TITLE,
                alignment: AlignmentType.CENTER,
                spacing: { after: 400 },
            }),
            new Paragraph({
                children: [
                    new TextRun({ text: "甲方（委托方）：", bold: true }),
                    new TextRun("志诚地产"),
                ],
            }),
            new Paragraph({
                children: [
                    new TextRun({ text: "乙方（受托方）：", bold: true }),
                    new TextRun("为爱科技衢州有限公司"),
                ],
                spacing: { after: 400 },
            }),
            new Paragraph({
                text: "根据《中华人民共和国民法典》及相关法律法规，甲乙双方本着平等、自愿、诚实信用的原则，就乙方为甲方提供 AI 赋能内部管理咨询服务事宜，达成如下协议：",
                spacing: { after: 400 },
            }),
            
            new Paragraph({ text: "第一条 合作目标", heading: HeadingLevel.HEADING_1 }),
            new Paragraph({
                text: "乙方利用人工智能（AI）技术，为甲方的内部管理、组织架构及业务流程提供全方位赋能，旨在提升甲方的协同效率、决策质量及整体竞争力，助力甲方实现数字化转型与智能化升级。",
                spacing: { after: 200 },
            }),

            new Paragraph({ text: "第二条 服务内容", heading: HeadingLevel.HEADING_1 }),
            new Paragraph({ text: "乙方提供的 AI 顾问服务包括但不限于以下内容：" }),
            new Paragraph({ text: "1. 组织管理赋能：协助甲方各组织部门（如人事、财务、运营、市场等）建立 AI 工作流，优化内部审批与沟通机制。", bullet: { level: 0 } }),
            new Paragraph({ text: "2. AI 工具集成建议：根据甲方业务需求，推荐并协助部署适合地产行业的 AI 办公工具、自动化流程及智能管理系统。", bullet: { level: 0 } }),
            new Paragraph({ text: "3. 管理层决策辅助：利用 AI 进行行业趋势分析、市场数据研判，为甲方中高层管理决策提供数据支持与方案建议。", bullet: { level: 0 } }),
            new Paragraph({ text: "4. 员工 AI 技能培训：定期为甲方员工提供 AI 通识及专业工具操作培训，培养地产行业的“AI+精英”。", bullet: { level: 0 } }),
            new Paragraph({ text: "5. 定期咨询会议：定期进行业务复盘与策略对标，确保 AI 赋能方案的有效落地。", bullet: { level: 0 }, spacing: { after: 200 } }),

            new Paragraph({ text: "第三条 合同期限", heading: HeadingLevel.HEADING_1 }),
            new Paragraph({ text: "1. 本合同有效期为一年，自 2026 年 5 月 1 日起至 2027 年 4 月 30 日止。" }),
            new Paragraph({ text: "2. 合同期满前 30 日内，双方可商洽续约事宜。", spacing: { after: 200 } }),

            new Paragraph({ text: "第四条 服务费用及支付方式", heading: HeadingLevel.HEADING_1 }),
            new Paragraph({ text: "1. 服务费用：本合同项下的咨询服务总费用为人民币 50,000.00 元/年（大写：人民币伍万元整）。" }),
            new Paragraph({ text: "2. 支付方式：" }),
            new Paragraph({ text: "- 合同签订后 [X] 个工作日内，甲方支付首期款项 [X] 元。", bullet: { level: 0 } }),
            new Paragraph({ text: "- 剩余款项按 [季度/半年] 支付，具体支付周期由双方另行补充。", bullet: { level: 0 } }),
            new Paragraph({ text: "3. 乙方收款账户：" }),
            new Paragraph({ text: "- 开户名称：为爱科技衢州有限公司", bullet: { level: 0 } }),
            new Paragraph({ text: "- 开户银行：[需补充]", bullet: { level: 0 } }),
            new Paragraph({ text: "- 账号：[需补充]", bullet: { level: 0 }, spacing: { after: 200 } }),

            new Paragraph({ text: "第五条 双方权利与义务", heading: HeadingLevel.HEADING_1 }),
            new Paragraph({ text: "1. 甲方权利与义务：" }),
            new Paragraph({ text: "- 甲方应及时向乙方提供开展服务所需的必要业务信息及资料。", bullet: { level: 0 } }),
            new Paragraph({ text: "- 甲方应配合乙方在内部各部门开展调研与培训。", bullet: { level: 0 } }),
            new Paragraph({ text: "- 甲方应按时足额支付服务费用。", bullet: { level: 0 } }),
            new Paragraph({ text: "2. 乙方权利与义务：" }),
            new Paragraph({ text: "- 乙方应配备专业人员提供高质量的 AI 咨询服务。", bullet: { level: 0 } }),
            new Paragraph({ text: "- 乙方应严格遵守甲方的保密制度，保护甲方的商业秘密与数据安全。", bullet: { level: 0 }, spacing: { after: 200 } }),

            new Paragraph({ text: "第六条 保密条款", heading: HeadingLevel.HEADING_1 }),
            new Paragraph({
                text: "乙方对在本合同履行过程中知悉的甲方商业秘密、经营数据及其他敏感信息负有严格的保密义务。除非法律要求 or 甲方书面许可，乙方不得向任何第三方披露。",
                spacing: { after: 200 },
            }),

            new Paragraph({ text: "第七条 违约责任", heading: HeadingLevel.HEADING_1 }),
            new Paragraph({ text: "任何一方违反本合同约定，应承担相应的违约责任，并赔偿因违约给对方造成的损失。", spacing: { after: 200 } }),

            new Paragraph({ text: "第八条 争议解决", heading: HeadingLevel.HEADING_1 }),
            new Paragraph({ text: "本合同在履行过程中发生的争议，由双方友好协商解决；协商不成的，可向甲方所在地人民法院提起诉讼。", spacing: { after: 200 } }),

            new Paragraph({ text: "第九条 其他", heading: HeadingLevel.HEADING_1 }),
            new Paragraph({ text: "1. 本合同一式两份，甲乙双方各执一份，具有同等法律效力。" }),
            new Paragraph({ text: "2. 本合同自双方盖章或授权代表签字之日起生效。", spacing: { after: 400 } }),

            new Paragraph({ text: "甲方（盖章）：____________________" }),
            new Paragraph({ text: "代表签字：____________________" }),
            new Paragraph({ text: "日期：2026年  月  日" }),
            new Paragraph({ text: "" }),
            new Paragraph({ text: "乙方（盖章）：为爱科技衢州有限公司" }),
            new Paragraph({ text: "代表签字：____________________" }),
            new Paragraph({ text: "日期：2026年  月  日" }),
        ],
    }],
});

Packer.toBuffer(doc).then((buffer) => {
    fs.writeFileSync("为爱科技与志诚地产_AI顾问咨询服务合同_V1.0.docx", buffer);
    console.log("Document created successfully.");
}).catch(err => {
    console.error("Error creating document:", err);
});
