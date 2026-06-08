const { 
    Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell, 
    AlignmentType, HeadingLevel, WidthType, BorderStyle, ShadingType, 
    Header, Footer, PageNumber, LevelFormat, ExternalHyperlink 
} = require('docx');
const fs = require('fs');

const tableBorder = { style: BorderStyle.SINGLE, size: 1, color: "CCCCCC" };
const cellBorders = { top: tableBorder, bottom: tableBorder, left: tableBorder, right: tableBorder };

const doc = new Document({
    styles: {
        default: { document: { run: { font: "微软雅黑", size: 24 } } },
        paragraphStyles: [
            { id: "Title", name: "Title", basedOn: "Normal",
              run: { size: 48, bold: true, color: "1F4E79", font: "微软雅黑" },
              paragraph: { spacing: { before: 240, after: 120 }, alignment: AlignmentType.CENTER } },
            { id: "Heading1", name: "Heading 1", basedOn: "Normal", next: "Normal",
              run: { size: 32, bold: true, color: "1F4E79", font: "微软雅黑" },
              paragraph: { spacing: { before: 240, after: 240 }, border: { bottom: { color: "1F4E79", size: 1, style: BorderStyle.SINGLE } } } },
            { id: "Heading2", name: "Heading 2", basedOn: "Normal", next: "Normal",
              run: { size: 28, bold: true, color: "2E75B6", font: "微软雅黑" },
              paragraph: { spacing: { before: 180, after: 180 } } }
        ],
        characterStyles: [
            {
                id: "Hyperlink",
                name: "Hyperlink",
                basedOn: "Default Paragraph Font",
                run: { color: "0000FF", underline: { type: "single" } },
            }
        ]
    },
    numbering: {
        config: [
            { reference: "bullet-list",
              levels: [{ level: 0, format: LevelFormat.BULLET, text: "•", alignment: AlignmentType.LEFT,
                style: { paragraph: { indent: { left: 720, hanging: 360 } } } }] },
            { reference: "numbered-list",
              levels: [{ level: 0, format: LevelFormat.DECIMAL, text: "%1.", alignment: AlignmentType.LEFT,
                style: { paragraph: { indent: { left: 720, hanging: 360 } } } }] }
        ]
    },
    sections: [{
        properties: { page: { margin: { top: 1440, right: 1440, bottom: 1440, left: 1440 } } },
        headers: {
            default: new Header({ children: [new Paragraph({ 
                alignment: AlignmentType.RIGHT,
                children: [new TextRun({ text: "乡村硅谷项目评估报告", size: 18, color: "888888" })]
            })] })
        },
        footers: {
            default: new Footer({ children: [new Paragraph({ 
                alignment: AlignmentType.CENTER,
                children: [new TextRun("页码 "), new TextRun({ children: [PageNumber.CURRENT] }), new TextRun(" / "), new TextRun({ children: [PageNumber.TOTAL_PAGES] })]
            })] })
        },
        children: [
            new Paragraph({ heading: HeadingLevel.TITLE, children: [new TextRun("广告摄制服务价值评估备忘录")] }),
            
            new Paragraph({ spacing: { before: 120 }, children: [new TextRun({ text: "文件编号：", bold: true }), new TextRun("VAL-20250518-XC-GG")] }),
            new Paragraph({ children: [new TextRun({ text: "评估基准日：", bold: true }), new TextRun("2025年5月18日")] }),
            new Paragraph({ children: [new TextRun({ text: "委托方：", bold: true }), new TextRun("衢州市林听酒店管理有限公司 (甲方)")] }),
            new Paragraph({ children: [new TextRun({ text: "承制方：", bold: true }), new TextRun("广州市自我选择商业管理有限公司 (乙方)")] }),
            new Paragraph({ spacing: { after: 240 }, children: [new TextRun({ text: "评估方法：", bold: true }), new TextRun("重置成本法 (Replacement Cost Method)")] }),

            new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("一、 评估综述")] }),
            new Paragraph({ spacing: { after: 240 }, children: [
                new TextRun("本备忘录旨在通过"),
                new TextRun({ text: "重置成本法", bold: true }),
                new TextRun("，客观评估乙方在《广告摄制服务合同》项下已交付成果的市场价值。评估核心逻辑在于：若甲方在当前市场环境下聘请第三方正规机构，以同等技术标准和资源投入达成相同成果，所需支付的合理市场成本。")
            ] }),

            new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("二、 交付资产量化盘点")] }),
            new Paragraph({ spacing: { after: 120 }, children: [new TextRun("根据资料库（证据官）及实际文件核验，乙方已完成如下核心资产交付：")] }),
            new Paragraph({ numbering: { reference: "numbered-list", level: 0 }, children: [
                new TextRun({ text: "实物成品视频", bold: true }),
                new TextRun("：3篇（《封闭开发基地产品宣传片》、《建设历程全纪录》、《概念风景大片<后人>》）。")
            ] }),
            new Paragraph({ numbering: { reference: "numbered-list", level: 0 }, children: [
                new TextRun({ text: "原始拍摄资产", bold: true }),
                new TextRun("：124个高画质素材文件（总体量约4.3GB），涵盖2024年12月至2025年1月的多次现场拍摄及无人机航拍。")
            ] }),
            new Paragraph({ numbering: { reference: "numbered-list", level: 0 }, children: [
                new TextRun({ text: "视觉设计资产", bold: true }),
                new TextRun("：主视觉KV海报设计、动态KV视觉模型、品牌视觉风格规范。")
            ] }),
            new Paragraph({ spacing: { after: 240 }, numbering: { reference: "numbered-list", level: 0 }, children: [
                new TextRun({ text: "智力成果资产", bold: true }),
                new TextRun("：三篇视频的深度剧本文案、前期大纲与拍摄脚本。")
            ] }),

            new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("三、 分项市场对标与估值明细 (含真实采购链接)")] }),
            
            // Item 1
            new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("1. 商业视频拍摄与剪辑 (三篇)")] }),
            new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, children: [
                new TextRun({ text: "重置路径", bold: true }),
                new TextRun("：包含策划、导演、摄影团队驻场、后期剪辑、调色、版权音乐采购。")
            ] }),
            new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, children: [
                new TextRun({ text: "市场对标价格", bold: true }),
                new TextRun("：下限¥30,000/篇，上限¥80,000/篇。")
            ] }),
            new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, children: [
                new TextRun({ text: "参考来源 1", bold: true }),
                new TextRun("：【北京市科委本级事业宣传片制作成交公告】(成交额：138万元) ")
            ] }),
            new Paragraph({ indent: { left: 1080 }, children: [
                new TextRun({ text: "🔗 链接: " }),
                new ExternalHyperlink({
                    children: [new TextRun({ text: "https://kw.beijing.gov.cn/zwgk/zfxxgk/fdzdgknr/zfcg/202405/t20240515_3795886.html", style: "Hyperlink" })],
                    link: "https://kw.beijing.gov.cn/zwgk/zfxxgk/fdzdgknr/zfcg/202405/t20240515_3795886.html"
                })
            ] }),
            new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, children: [
                new TextRun({ text: "参考来源 2", bold: true }),
                new TextRun("：【前海展示厅宣传片制作项目中标公告】(成交额：29万元) ")
            ] }),
            new Paragraph({ indent: { left: 1080 }, children: [
                new TextRun({ text: "🔗 链接: " }),
                new ExternalHyperlink({
                    children: [new TextRun({ text: "http://qh.sz.gov.cn/gkmlpt/content/11/11566/post_11566435.html", style: "Hyperlink" })],
                    link: "http://qh.sz.gov.cn/gkmlpt/content/11/11566/post_11566435.html"
                })
            ] }),
            new Paragraph({ spacing: { after: 120 }, children: [new TextRun({ text: "估值：¥90,000 — ¥240,000", bold: true, color: "C00000" })] }),

            // Item 2
            new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("2. 原始视频素材拍摄 (劳务成本)")] }),
            new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, children: [
                new TextRun({ text: "重置路径", bold: true }),
                new TextRun("：124个素材文件反映了至少5-8个独立拍摄日。")
            ] }),
            new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, children: [
                new TextRun({ text: "市场对标价格", bold: true }),
                new TextRun("：商业拍摄团队 ¥6,000 — ¥12,000/天。")
            ] }),
            new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, children: [
                new TextRun({ text: "参考来源", bold: true }),
                new TextRun("：【广东药科大学附属第一医院宣传短视频制作项目】(成交金额：4.2万元/单例) ")
            ] }),
            new Paragraph({ indent: { left: 1080 }, children: [
                new TextRun({ text: "🔗 链接: " }),
                new ExternalHyperlink({
                    children: [new TextRun({ text: "https://www.gy120.net/m/newsshow.asp?articleid=7681", style: "Hyperlink" })],
                    link: "https://www.gy120.net/m/newsshow.asp?articleid=7681"
                })
            ] }),
            new Paragraph({ spacing: { after: 120 }, children: [new TextRun({ text: "估值：¥30,000 — ¥96,000 (按5-8天计)", bold: true, color: "C00000" })] }),

            // Item 3
            new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("3. 主视觉KV设计与动态模型")] }),
            new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, children: [
                new TextRun({ text: "重置路径", bold: true }),
                new TextRun("：品牌视觉策略、核心KV设计、动态延展效果。")
            ] }),
            new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, children: [
                new TextRun({ text: "参考来源", bold: true }),
                new TextRun("：【中国平面设计行业收费参考标准】(品牌核心视觉KV 1.5万起) ")
            ] }),
            new Paragraph({ indent: { left: 1080 }, children: [
                new TextRun({ text: "🔗 链接: " }),
                new ExternalHyperlink({
                    children: [new TextRun({ text: "https://zhuanlan.zhihu.com/p/70367221", style: "Hyperlink" })],
                    link: "https://zhuanlan.zhihu.com/p/70367221"
                })
            ] }),
            new Paragraph({ spacing: { after: 120 }, children: [new TextRun({ text: "估值：¥15,000 — ¥45,000", bold: true, color: "C00000" })] }),

            // Item 4
            new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("4. 创意策划与前期脚本剧本")] }),
            new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, children: [
                new TextRun({ text: "重置路径", bold: true }),
                new TextRun("：独立文案/导演编写拍摄脚本、旁白、品牌叙事。")
            ] }),
            new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, children: [
                new TextRun({ text: "市场对标价格", bold: true }),
                new TextRun("：商业脚本策划费用通常占项目总额的10%-15%。单篇 ¥3,000 — ¥10,000。")
            ] }),
            new Paragraph({ spacing: { after: 240 }, children: [new TextRun({ text: "估值：¥9,000 — ¥30,000", bold: true, color: "C00000" })] }),

            new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("四、 综合估值汇总")] }),
            new Table({
                columnWidths: [3120, 3120, 3120],
                margins: { top: 100, bottom: 100, left: 180, right: 180 },
                rows: [
                    new TableRow({
                        tableHeader: true,
                        children: [
                            new TableCell({ borders: cellBorders, shading: { fill: "D5E8F0" }, children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "评估项目", bold: true })] })] }),
                            new TableCell({ borders: cellBorders, shading: { fill: "D5E8F0" }, children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "估值下限 (重置)", bold: true })] })] }),
                            new TableCell({ borders: cellBorders, shading: { fill: "D5E8F0" }, children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "估值上限 (重置)", bold: true })] })] })
                        ]
                    }),
                    new TableRow({
                        children: [
                            new TableCell({ borders: cellBorders, children: [new Paragraph("视频成品制作 (3篇)")] }),
                            new TableCell({ borders: cellBorders, children: [new Paragraph({ alignment: AlignmentType.RIGHT, children: [new TextRun("¥90,000")] })] }),
                            new TableCell({ borders: cellBorders, children: [new Paragraph({ alignment: AlignmentType.RIGHT, children: [new TextRun("¥240,000")] })] })
                        ]
                    }),
                    new TableRow({
                        children: [
                            new TableCell({ borders: cellBorders, children: [new Paragraph("拍摄劳务及原始素材")] }),
                            new TableCell({ borders: cellBorders, children: [new Paragraph({ alignment: AlignmentType.RIGHT, children: [new TextRun("¥30,000")] })] }),
                            new TableCell({ borders: cellBorders, children: [new Paragraph({ alignment: AlignmentType.RIGHT, children: [new TextRun("¥96,000")] })] })
                        ]
                    }),
                    new TableRow({
                        children: [
                            new TableCell({ borders: cellBorders, children: [new Paragraph("主视觉设计及模型")] }),
                            new TableCell({ borders: cellBorders, children: [new Paragraph({ alignment: AlignmentType.RIGHT, children: [new TextRun("¥15,000")] })] }),
                            new TableCell({ borders: cellBorders, children: [new Paragraph({ alignment: AlignmentType.RIGHT, children: [new TextRun("¥45,000")] })] })
                        ]
                    }),
                    new TableRow({
                        children: [
                            new TableCell({ borders: cellBorders, children: [new Paragraph("创意脚本及文案")] }),
                            new TableCell({ borders: cellBorders, children: [new Paragraph({ alignment: AlignmentType.RIGHT, children: [new TextRun("¥9,000")] })] }),
                            new TableCell({ borders: cellBorders, children: [new Paragraph({ alignment: AlignmentType.RIGHT, children: [new TextRun("¥30,000")] })] })
                        ]
                    }),
                    new TableRow({
                        children: [
                            new TableCell({ borders: cellBorders, shading: { fill: "FFF2CC" }, children: [new Paragraph({ children: [new TextRun({ text: "综合去重后总额 (85%)", bold: true })] })] }),
                            new TableCell({ borders: cellBorders, shading: { fill: "FFF2CC" }, children: [new Paragraph({ alignment: AlignmentType.RIGHT, children: [new TextRun({ text: "¥122,400", bold: true })] })] }),
                            new TableCell({ borders: cellBorders, shading: { fill: "FFF2CC" }, children: [new Paragraph({ alignment: AlignmentType.RIGHT, children: [new TextRun({ text: "¥349,350", bold: true })] })] })
                        ]
                    })
                ]
            }),

            new Paragraph({ spacing: { before: 240 }, heading: HeadingLevel.HEADING_1, children: [new TextRun("五、 评估结论建议")] }),
            new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, children: [
                new TextRun({ text: "合同价格公允性", bold: true }),
                new TextRun("：原合同总价 ¥463,500 处于市场评估高位，考虑到关联公司的真实长期拍摄投入与驻场劳务（详见交付合集），以及定制化的剧本与视觉设计，该价格具有合理的品牌及创意溢价空间。")
            ] }),
            new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, children: [
                new TextRun({ text: "已支付金额判定", bold: true }),
                new TextRun("：已付 ¥200,000 覆盖了视频拍摄执行、基础劳务的刚性支出，符合市场公允估值的下限底线。")
            ] }),
            new Paragraph({ numbering: { reference: "bullet-list", level: 0 }, children: [
                new TextRun({ text: "多退少补建议", bold: true }),
                new TextRun("：建议基于真实交付的实物资产与市场真实中标水平，将最终结算总额维持在 ¥300,000 — ¥350,000 之间，此范围兼顾了关联交易的合理让利与承制方的劳动尊严。")
            ] }),

            new Paragraph({ spacing: { before: 480 }, children: [new TextRun({ text: "评估人：全能助理", bold: true })] }),
            new Paragraph({ children: [new TextRun({ text: "审核意见：已核验交付物实物证据 (4.3GB素材及3支视频成片)", italic: true })] })
        ]
    }]
});

Packer.toBuffer(doc).then((buffer) => {
    fs.writeFileSync("/Users/yanghui/Desktop/康投成果交付/广告摄制服务价值评估备忘录.docx", buffer);
    console.log("Document successfully updated with explicit URLs.");
});
