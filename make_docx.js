const fs = require("fs");
const { Document, Packer, Paragraph, TextRun, HeadingLevel, AlignmentType, LevelFormat } = require("docx");

const doc = new Document({
    styles: {
        default: { document: { run: { font: "Arial", size: 24 } } },
        paragraphStyles: [
            { id: "Heading1", name: "Heading 1", basedOn: "Normal", next: "Normal", run: { size: 36, bold: true }, paragraph: { spacing: { before: 240, after: 120 }, outlineLevel: 0 } },
            { id: "Heading2", name: "Heading 2", basedOn: "Normal", next: "Normal", run: { size: 28, bold: true }, paragraph: { spacing: { before: 180, after: 120 }, outlineLevel: 1 } },
        ]
    },
    numbering: {
        config: [
            { reference: "bullet-list", levels: [{ level: 0, format: LevelFormat.BULLET, text: "•", alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 720, hanging: 360 } } } }] },
            { reference: "num-list", levels: [{ level: 0, format: LevelFormat.DECIMAL, text: "%1.", alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 720, hanging: 360 } } } }] }
        ]
    },
    sections: [{
        children: [
            new Paragraph({ text: "关于“东坪乡村硅谷”项目股权收购争议的情况说明", heading: HeadingLevel.HEADING_1, alignment: AlignmentType.CENTER }),
            new Paragraph({ children: [new TextRun({ text: "日期：2026年5月21日", bold: true })] }),
            new Paragraph({ children: [new TextRun({ text: "针对事项：", bold: true }), new TextRun("衢州市林听酒店管理有限公司股权收购谈判")] }),
            new Paragraph({ children: [new TextRun({ text: "受众：", bold: true }), new TextRun("代理律师 / 相关决策领导")] }),

            new Paragraph({ text: "一、 项目前世今生与引入背景", heading: HeadingLevel.HEADING_2 }),
            new Paragraph({ text: "1. 项目起源（2020年）：", numbering: { reference: "num-list", level: 0 } }),
            new Paragraph({ text: "本项目（以下称“乡村硅谷”）缘起于2020年，时任衢州市委书记徐文光对“乡村硅谷”这一创新型乡村振兴理念高度认可。在徐书记的推动下，我方作为创始团队被引入衢江区东坪村，打造中国第一个“乡村硅谷”标杆项目。" }),
            new Paragraph({ text: "2. 初期合作态势：", numbering: { reference: "num-list", level: 0 } }),
            new Paragraph({ text: "招商引资过程中，衢江区委、区政府及康投集团高层领导对项目给予了高度支持。康投底层执行人员存有严重认知偏见，认为乡村项目属于“面子工程”，这种认知偏差导致在实际运营中存在抵触。我方当时并不知晓这种认知偏差，对合作比较乐观。" }),
            new Paragraph({ text: "3. 管理层变迁与矛盾升级：", numbering: { reference: "num-list", level: 0 } }),
            new Paragraph({ text: "2021年合资公司“林听”成立。随着国企领导层更替，新任领导对历史渊源了解不足，受底层执行人员误导，开始对前期协议及管理模式产生质疑。" }),

            new Paragraph({ text: "二、 融资困境与担保争议", heading: HeadingLevel.HEADING_2 }),
            new Paragraph({ text: "1. 融资需求与康投方不作为：", numbering: { reference: "num-list", level: 0 } }),
            new Paragraph({ text: "建设资金出现缺口，林听公司向银行申请150万元贷款。康投方作为股东不仅不提供信用担保，甚至在不需其担保的情况下，拒绝在股东决议上签字，阻碍公司获取信贷支持。" }),
            new Paragraph({ text: "2. 大股东个人信用背书与逼退：", numbering: { reference: "num-list", level: 0 } }),
            new Paragraph({ text: "我方（大股东个人）不得不承担了全部融资担保责任。由于康投方在资金链紧张时的不配合、对管理动作的干扰，导致我方难以为继。无可奈何之下，只能接受由康投方收购我方股权的程序。" }),

            new Paragraph({ text: "三、 基本信息与持股情况", heading: HeadingLevel.HEADING_2 }),
            new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, text: "项目主体：衢州市林听酒店管理有限公司。" }),
            new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, text: "股权结构：广州自我选择商业管理有限公司持股 66%（660 万元）；衢江康投持股 34%（340 万元）。" }),
            new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, text: "资金总规模：累计投入约 1950 万元（股东出资1000万，补贴800万，贷款150万）。" }),

            new Paragraph({ text: "四、 谈判现状与核心诉求对比", heading: HeadingLevel.HEADING_2 }),
            new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, text: "我方诉求：要求康投方以回收全部投资本金（660 万元）为前提进行股权收购。" }),
            new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, text: "康投方主张：主张按林听公司当前的账面净资产（处于亏损状态）按股比进行折价收购。" }),
            new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, text: "核心分歧：管理颗粒度对齐问题。由于合同约定按民企风格管理，现要求回溯至国企标准在客观上不可行，且审计风险高。" }),

            new Paragraph({ text: "五、 账面亏损的客观原因分析", heading: HeadingLevel.HEADING_2 }),
            new Paragraph({ numbering: { reference: "num-list", level: 0 }, text: "建设周期长，经营期短：项目施工3年，实际试运营不足1年，前期刚性支出无经营收入抵扣。" }),
            new Paragraph({ numbering: { reference: "num-list", level: 0 }, text: "极端气候影响：施工期间有283天处于雨季，工期非正常拉长增加了成本。" }),
            new Paragraph({ numbering: { reference: "num-list", level: 0 }, text: "甲方基础配套违约（核心贬值因素）：康投方未落实红线外“三通一平”，导致项目无法办理消防验收，悬崖酒店等资产无法取得产权证，导致评估严重减值。" }),

            new Paragraph({ text: "六、 合同依据与历史异常交易", heading: HeadingLevel.HEADING_2 }),
            new Paragraph({ numbering: { reference: "num-list", level: 0 }, text: "管理权确认（第3.1.1条）：明确委托乙方管理，60万/年运营管理费系正常管理输出。" }),
            new Paragraph({ numbering: { reference: "num-list", level: 0 }, text: "500万品牌费让渡：我方曾受压放弃现金补贴转分红，现合作基础动摇应重新审视。" }),
            new Paragraph({ numbering: { reference: "num-list", level: 0 }, text: "深泓水利异常交易：康投子公司398万合同仅执行90万且导致班组撤场，资金被无故占用5年。" }),

            new Paragraph({ text: "七、 建议律师重点介入的法律逻辑", heading: HeadingLevel.HEADING_2 }),
            new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, text: "违约损害赔偿对冲：以康投方3.1.3条违约导致的资产贬值，抵扣其主张的“账面亏损”。" }),
            new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, text: "管理价值辩护：基于3.1.1条确认我方管理模式的合法性。" }),
            new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, text: "对等清算申请：对深泓水利合同存在的虚增业绩及资金占用行为申请同步审计。" }),

            new Paragraph({ text: "说明人：广州自我选择商业管理有限公司", alignment: AlignmentType.RIGHT, spacing: { before: 400 } }),
            new Paragraph({ text: "日期：2026年5月21日", alignment: AlignmentType.RIGHT })
        ]
    }]
});

Packer.toBuffer(doc).then(buffer => {
    fs.writeFileSync("/Users/yanghui/Desktop/东坪乡村硅谷股权收购争议情况说明.docx", buffer);
});
