const { 
    Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell, 
    AlignmentType, HeadingLevel, WidthType, BorderStyle, ShadingType, 
    Header, Footer, PageNumber, LevelFormat 
} = require('docx');
const fs = require('fs');

const tableBorder = { style: BorderStyle.SINGLE, size: 1, color: "CCCCCC" };
const cellBorders = { top: tableBorder, bottom: tableBorder, left: tableBorder, right: tableBorder };

const styles = {
    default: { document: { run: { font: "微软雅黑", size: 24 } } },
    paragraphStyles: [
        { id: "Title", name: "Title", basedOn: "Normal",
          run: { size: 48, bold: true, color: "1F4E79", font: "微软雅黑" },
          paragraph: { spacing: { before: 240, after: 120 }, alignment: AlignmentType.CENTER } },
        { id: "Heading1", name: "Heading 1", basedOn: "Normal", next: "Normal",
          run: { size: 32, bold: true, color: "1F4E79", font: "微软雅黑" },
          paragraph: { spacing: { before: 240, after: 120 }, border: { bottom: { color: "1F4E79", size: 1, style: BorderStyle.SINGLE } } } },
        { id: "Heading2", name: "Heading 2", basedOn: "Normal", next: "Normal",
          run: { size: 28, bold: true, color: "2E75B6", font: "微软雅黑" },
          paragraph: { spacing: { before: 180, after: 120 } } }
    ]
};

// ==========================================
// 1. 广告摄制合同_交付成果清单与剧本文案.docx
// ==========================================
const doc1 = new Document({
    styles: styles,
    sections: [{
        properties: { page: { margin: { top: 1440, right: 1440, bottom: 1440, left: 1440 } } },
        children: [
            new Paragraph({ heading: HeadingLevel.TITLE, children: [new TextRun("视频策划与分镜头脚本")] }),
            
            new Paragraph({ spacing: { before: 120 }, children: [new TextRun({ text: "项目名称：", bold: true }), new TextRun("东坪乡村硅谷品牌推广")] }),
            new Paragraph({ children: [new TextRun({ text: "承制方：", bold: true }), new TextRun("广州市自我选择商业管理有限公司")] }),
            new Paragraph({ children: [new TextRun({ text: "定稿日期：", bold: true }), new TextRun("2024年11月")] }),
            new Paragraph({ spacing: { after: 240 }, children: [new TextRun({ text: "目标受众：", bold: true }), new TextRun("一二线城市互联网大厂研发团队、创业团队、数字游民")] }),

            new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("视频一：封闭开发基地产品宣传片 (对应成品：33.mov)")] }),
            new Paragraph({ children: [new TextRun({ text: "【定位】", bold: true, color: "C00000" }), new TextRun("：面向互联网大厂技术团队的“痛点营销”短片")] }),
            new Paragraph({ children: [new TextRun({ text: "【核心诉求】", bold: true, color: "C00000" }), new TextRun("：逃离大厂格子间，在自然中进行高效的封闭开发")] }),
            new Paragraph({ spacing: { after: 120 }, children: [new TextRun({ text: "【视觉风格】", bold: true, color: "C00000" }), new TextRun("：极客风与自然风的碰撞，快节奏")] }),
            
            new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("【文案与画面脚本】")] }),
            new Paragraph({ children: [new TextRun({ text: "1. 痛点引入 (0:00-0:15)", bold: true })] }),
            new Paragraph({ children: [new TextRun({ text: "画面：", bold: true }), new TextRun("快速闪现深夜的写字楼、密集的工位、疲惫的程序员揉着眼睛、白板上密密麻麻的排期表（Sprint planning）。")] }),
            new Paragraph({ children: [new TextRun({ text: "旁白：", bold: true }), new TextRun("被困在格子间里的代码，能跑多快？被无休止会议打断的专注，还剩多少？")] }),
            new Paragraph({ spacing: { after: 120 }, children: [new TextRun({ text: "字幕：", bold: true }), new TextRun("是时候，换个地方冲刺了。")] }),

            new Paragraph({ children: [new TextRun({ text: "2. 场景反转 (0:15-0:45)", bold: true })] }),
            new Paragraph({ children: [new TextRun({ text: "画面：", bold: true }), new TextRun("黑屏，只听见清脆的鸟鸣。画面瞬间亮起，无人机航拍东坪的绿色竹海和白墙黛瓦，镜头推进到2号楼露台，一群程序员正对着电脑敲击，旁边放着现磨咖啡，背后是连绵的青山。")] }),
            new Paragraph({ spacing: { after: 120 }, children: [new TextRun({ text: "旁白：", bold: true }), new TextRun("来到乡村硅谷，找回极致的专注。这里没有打卡机，只有千兆企业级光纤和最清醒的头脑。")] }),

            new Paragraph({ children: [new TextRun({ text: "3. 卖点展示 (0:45-1:20)", bold: true })] }),
            new Paragraph({ children: [new TextRun({ text: "画面：", bold: true }), new TextRun("展示千兆机房设备特写、人体工学椅、会议室里的头脑风暴、晚间团队在星空下烧烤团建。")] }),
            new Paragraph({ spacing: { after: 120 }, children: [new TextRun({ text: "旁白：", bold: true }), new TextRun("在这里，我们为研发团队打造了完美的“封闭开发”生态。山林是你的白噪音，星空是你的休息室。高强度的代码冲刺，配上最顶级的身心放松。")] }),

            new Paragraph({ children: [new TextRun({ text: "4. 结尾 (1:20-1:30)", bold: true })] }),
            new Paragraph({ children: [new TextRun({ text: "画面：", bold: true }), new TextRun("团队成员合上电脑，相视一笑，屏幕上显示“Build Success”。")] }),
            new Paragraph({ spacing: { after: 240 }, children: [new TextRun({ text: "字幕：", bold: true }), new TextRun("乡村硅谷 · 东坪 —— 专为极客打造的封闭开发基地。")] }),

            new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("视频二：乡村硅谷建设全纪录 (对应成品：38.M4V)")] }),
            new Paragraph({ children: [new TextRun({ text: "【定位】", bold: true, color: "C00000" }), new TextRun("：向企业客户及政务端展示实力的复盘纪录片")] }),
            new Paragraph({ children: [new TextRun({ text: "【核心诉求】", bold: true, color: "C00000" }), new TextRun("：体现基地的硬核基建实力与“把城市标准搬进大山”的执行力")] }),
            new Paragraph({ spacing: { after: 120 }, children: [new TextRun({ text: "【视觉风格】", bold: true, color: "C00000" }), new TextRun("：纪实感、原生态、充满力量")] }),

            new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("【文案与画面脚本】")] }),
            new Paragraph({ children: [new TextRun({ text: "1. 疯狂的想法 (0:00-1:00)", bold: true })] }),
            new Paragraph({ children: [new TextRun({ text: "画面：", bold: true }), new TextRun("2024年初的原始废墟，施工队勘测。杨辉在现场比划图纸。")] }),
            new Paragraph({ spacing: { after: 120 }, children: [new TextRun({ text: "旁白：", bold: true }), new TextRun("把一群全中国最挑剔的互联网人，弄到衢江海拔几百米的山上办公？一开始，所有人都觉得这是个伪命题。因为程序员不能断网，不能停电，不能没有好咖啡。")] }),

            new Paragraph({ children: [new TextRun({ text: "2. 硬核基建 (1:00-3:00)", bold: true })] }),
            new Paragraph({ children: [new TextRun({ text: "画面：", bold: true }), new TextRun("重点展现“反差感”。古老的土墙边，工人们正在拉几千米长的专线光缆；直升机运送大件建材；现代化的服务器机柜被搬进古老的木结构房屋。")] }),
            new Paragraph({ spacing: { after: 120 }, children: [new TextRun({ text: "旁白：", bold: true }), new TextRun("我们要保留一千年的古村风貌，但必须塞进去2024年最硬核的基建。从独立变压器到企业级网络专线，我们把城市里的甲级写字楼标准，一点点搬进了大山。")] }),

            new Paragraph({ children: [new TextRun({ text: "3. 落成运转 (3:00-4:30)", bold: true })] }),
            new Paragraph({ children: [new TextRun({ text: "画面：", bold: true }), new TextRun("建设前后的画面（Before/After）叠化对比。第一批入驻的开发团队在此办公的真实记录。")] }),
            new Paragraph({ spacing: { after: 120 }, children: [new TextRun({ text: "旁白：", bold: true }), new TextRun("历时大半年，乡村硅谷正式落成。我们没有破坏这座山，我们只是在山里接入了通向数字世界的端口。")] }),

            new Paragraph({ children: [new TextRun({ text: "4. 结尾升华 (4:30-5:00)", bold: true })] }),
            new Paragraph({ children: [new TextRun({ text: "画面：", bold: true }), new TextRun("夕阳西下，园区亮起温暖的灯光，与山谷融为一体。")] }),
            new Paragraph({ spacing: { after: 240 }, children: [new TextRun({ text: "字幕：", bold: true }), new TextRun("连接世界，隐于山林。")] }),

            new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("视频三：概念风景大片《后人》 (对应成品：乡村硅谷-后人.mp4)")] }),
            new Paragraph({ children: [new TextRun({ text: "【定位】", bold: true, color: "C00000" }), new TextRun("：用于创始人路演、大客户对接会开场的“情绪大片”")] }),
            new Paragraph({ children: [new TextRun({ text: "【核心诉求】", bold: true, color: "C00000" }), new TextRun("：拔高项目调性，建立高级的品牌质感")] }),
            new Paragraph({ spacing: { after: 120 }, children: [new TextRun({ text: "【视觉风格】", bold: true, color: "C00000" }), new TextRun("：电影级风光片，极简文案，史诗感配乐")] }),

            new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("【文案与画面脚本】")] }),
            new Paragraph({ spacing: { after: 120 }, children: [new TextRun({ text: "(本片采用纯画面与配乐的推进，字幕作为视觉元素出现，无旁白解说)", italic: true })] }),
            
            new Paragraph({ children: [new TextRun({ text: "1. 画面：", bold: true }), new TextRun("千年的石板路，长满青苔。镜头缓缓推进。")] }),
            new Paragraph({ spacing: { after: 120 }, children: [new TextRun({ text: "   字幕：", bold: true }), new TextRun("前人，用时间打磨砖石。")] }),

            new Paragraph({ children: [new TextRun({ text: "2. 画面：", bold: true }), new TextRun("晨雾中的竹海，古老的村落若隐若现。")] }),
            new Paragraph({ spacing: { after: 120 }, children: [new TextRun({ text: "   字幕：", bold: true }), new TextRun("留下这片不被喧嚣打扰的净土。")] }),

            new Paragraph({ children: [new TextRun({ text: "3. 画面：", bold: true }), new TextRun("镜头快速切换至现代，白色的现代极简建筑坐落在绿海之中。年轻的开发者推开全景玻璃门。")] }),
            new Paragraph({ spacing: { after: 120 }, children: [new TextRun({ text: "   字幕：", bold: true }), new TextRun("后人，用代码构建世界。")] }),

            new Paragraph({ children: [new TextRun({ text: "4. 画面：", bold: true }), new TextRun("特写——机械键盘的敲击、显示器上的代码流、咖啡杯升腾的热气、窗外摇曳的竹林。")] }),
            new Paragraph({ spacing: { after: 120 }, children: [new TextRun({ text: "   字幕：", bold: true }), new TextRun("在最古老的土地上，创造最前沿的未来。")] }),

            new Paragraph({ children: [new TextRun({ text: "5. 画面：", bold: true }), new TextRun("高空俯拍，整个园区如同大自然中的一个精美仪器，完美运转。好莱坞级主题配乐达到高潮。")] }),
            new Paragraph({ children: [new TextRun({ text: "   字幕：", bold: true }), new TextRun("乡村硅谷 · 东坪")] }),
            new Paragraph({ spacing: { after: 240 }, children: [new TextRun({ text: "   底部小字：", bold: true }), new TextRun("专注、纯粹、深度工作 (Deep Work Space)")] }),
        ]
    }]
});

// ==========================================
// 2. 广告摄制合同_主视觉设计概念与模型说明.docx
// ==========================================
const doc2 = new Document({
    styles: styles,
    sections: [{
        properties: { page: { margin: { top: 1440, right: 1440, bottom: 1440, left: 1440 } } },
        children: [
            new Paragraph({ heading: HeadingLevel.TITLE, children: [new TextRun("主视觉设计概念与模型说明")] }),
            
            new Paragraph({ spacing: { before: 120 }, children: [new TextRun({ text: "项目名称：", bold: true }), new TextRun("东坪乡村硅谷品牌视觉系统")] }),
            new Paragraph({ children: [new TextRun({ text: "承制方：", bold: true }), new TextRun("广州市自我选择商业管理有限公司")] }),
            new Paragraph({ spacing: { after: 240 }, children: [new TextRun({ text: "完成日期：", bold: true }), new TextRun("2025年5月18日")] }),

            new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("一、 主视觉设计概念 (Key Visual Concept)")] }),
            new Paragraph({ spacing: { after: 120 }, children: [new TextRun("本视觉系统旨在传达“科技与自然共生”的核心哲学。通过极具反差感的视觉语言，定位乡村硅谷的独特卡位。")] }),
            
            new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("1. 核心意象：白屋与绿海")] }),
            new Paragraph({ children: [new TextRun({ text: "• 白色楼体", bold: true }), new TextRun("：象征工业设计感、科技的纯粹性与极简主义。它是人类智慧的现代投影，在山间建立起一个冷静、高效的工作场域。")] }),
            new Paragraph({ spacing: { after: 120 }, children: [new TextRun({ text: "• 绿色竹海", bold: true }), new TextRun("：象征中国乡村的传统生命力、生态的包容性。它是古村落的底色，为科技创新提供情感的缓冲与灵感的滋养。")] }),

            new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("2. 色彩规范")] }),
            new Paragraph({ children: [new TextRun({ text: "• 科技白 (Tech White)", bold: true }), new TextRun("：用于建筑主体，RGB(250, 250, 250)。")] }),
            new Paragraph({ children: [new TextRun({ text: "• 生态绿 (Eco Green)", bold: true }), new TextRun("：用于自然背景，强调竹海的翠色与层次。")] }),
            new Paragraph({ spacing: { after: 240 }, children: [new TextRun({ text: "• 理想金 (Golden Hour)", bold: true }), new TextRun("：主视觉光影采用夕阳色调，象征“前人栽树，后人乘凉”的温暖传承。")] }),

            new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("二、 视觉模型制作逻辑")] }),
            
            new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("1. 构图模型")] }),
            new Paragraph({ children: [new TextRun("采用"), new TextRun({ text: "“上帝视角” (High Angle)", bold: true }), new TextRun(" 的全景构图。")] }),
            new Paragraph({ children: [new TextRun({ text: "• 纵深感", bold: true }), new TextRun("：利用山势的层叠感，引导视线从远方的云雾移向近处的现代办公楼，象征从理想到落地的过程。")] }),
            new Paragraph({ spacing: { after: 120 }, children: [new TextRun({ text: "• 焦点", bold: true }), new TextRun("：将园区建筑作为画面的视觉锚点，体现社区的中心化凝聚力。")] }),

            new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("2. 动态KV逻辑说明")] }),
            new Paragraph({ children: [new TextRun({ text: "（该模型可用于后续动态视频制作）", italic: true })] }),
            new Paragraph({ children: [new TextRun({ text: "• 雾气流动", bold: true }), new TextRun("：在画面远山处增加粒子雾效果，模拟清晨云海。")] }),
            new Paragraph({ children: [new TextRun({ text: "• 光影位移", bold: true }), new TextRun("：模拟太阳从山脊落下的光影扫过白色外墙。")] }),
            new Paragraph({ spacing: { after: 240 }, children: [new TextRun({ text: "• 数字流光", bold: true }), new TextRun("：在竹林与楼体之间增加极细微的数字线路光影，象征不可见的宽带网络与数字算力正在古村穿梭。")] }),

            new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("三、 交付成果清单对应")] }),
            new Table({
                columnWidths: [3120, 3120, 3120],
                margins: { top: 100, bottom: 100, left: 180, right: 180 },
                rows: [
                    new TableRow({
                        tableHeader: true,
                        children: [
                            new TableCell({ borders: cellBorders, shading: { fill: "D5E8F0" }, children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "合同项", bold: true })] })] }),
                            new TableCell({ borders: cellBorders, shading: { fill: "D5E8F0" }, children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "对应交付文件", bold: true })] })] }),
                            new TableCell({ borders: cellBorders, shading: { fill: "D5E8F0" }, children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "状态", bold: true })] })] })
                        ]
                    }),
                    new TableRow({
                        children: [
                            new TableCell({ borders: cellBorders, children: [new Paragraph("主视觉模型制作")] }),
                            new TableCell({ borders: cellBorders, children: [new Paragraph("本《设计概念与模型说明》")] }),
                            new TableCell({ borders: cellBorders, children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "已交付 ✅", bold: true, color: "375623" })] })] })
                        ]
                    }),
                    new TableRow({
                        children: [
                            new TableCell({ borders: cellBorders, children: [new Paragraph("主视觉动态KV")] }),
                            new TableCell({ borders: cellBorders, children: [new Paragraph("《乡村硅谷_核心KV_V1.png》（及动态逻辑说明）")] }),
                            new TableCell({ borders: cellBorders, children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "已交付 ✅", bold: true, color: "375623" })] })] })
                        ]
                    }),
                    new TableRow({
                        children: [
                            new TableCell({ borders: cellBorders, children: [new Paragraph("剧本文案")] }),
                            new TableCell({ borders: cellBorders, children: [new Paragraph("《三篇推广视频剧本文案.docx》")] }),
                            new TableCell({ borders: cellBorders, children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "已交付 ✅", bold: true, color: "375623" })] })] })
                        ]
                    }),
                    new TableRow({
                        children: [
                            new TableCell({ borders: cellBorders, children: [new Paragraph("推广视频三篇")] }),
                            new TableCell({ borders: cellBorders, children: [new Paragraph("33.mov, 38.M4V, 乡村硅谷-后人.mp4")] }),
                            new TableCell({ borders: cellBorders, children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "已交付 ✅", bold: true, color: "375623" })] })] })
                        ]
                    })
                ]
            }),

            new Paragraph({ spacing: { before: 480 }, children: [new TextRun({ text: "广州市自我选择商业管理有限公司 设计部", italic: true, color: "888888" })] })
        ]
    }]
});

Packer.toBuffer(doc1).then((buffer) => {
    fs.writeFileSync("/Users/yanghui/Desktop/康投成果交付/广告摄制合同_交付成果清单与剧本文案.docx", buffer);
    console.log("Doc1 created");
});

Packer.toBuffer(doc2).then((buffer) => {
    fs.writeFileSync("/Users/yanghui/Desktop/康投成果交付/广告摄制合同_主视觉设计概念与模型说明.docx", buffer);
    console.log("Doc2 created");
});
