const {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell,
  Header, Footer, AlignmentType, HeadingLevel, BorderStyle, WidthType,
  ShadingType, VerticalAlign, PageNumber, LevelFormat, PageBreak
} = require('docx');
const fs = require('fs');
const path = require('path');

// ── 颜色主题 ────────────────────────────────────────────────
const C = {
  navy:    '1F3864',
  blue:    '2E75B6',
  lightBl: 'DAE3F3',
  gold:    'C9A227',
  goldLt:  'FFF2CC',
  teal:    '1F6B75',
  tealLt:  'D9EEF0',
  orange:  'C55A11',
  orangeLt:'FCE4D6',
  gray1:   'F2F2F2',
  gray2:   'D9D9D9',
  black:   '000000',
  white:   'FFFFFF',
  red:     'C00000',
};

const border = (color='CCCCCC') => ({ style: BorderStyle.SINGLE, size: 4, color });
const cellBorder = (c='BBBBBB') => ({ top:border(c),bottom:border(c),left:border(c),right:border(c) });
const noBorder = () => ({ style: BorderStyle.NONE, size: 0, color: 'FFFFFF' });
const noCellBorder = () => ({ top:noBorder(),bottom:noBorder(),left:noBorder(),right:noBorder() });

// ── 辅助函数 ────────────────────────────────────────────────
function p(text, opts={}) {
  return new Paragraph({ spacing:{before:80,after:80}, children:[new TextRun({text, ...opts})] });
}
function blank() { return new Paragraph({ children:[new TextRun('')] }); }

function sectionHeader(num, title, color=C.navy) {
  return new Table({
    columnWidths:[9360], margins:{top:0,bottom:0,left:0,right:0},
    rows:[new TableRow({ children:[
      new TableCell({
        borders: noCellBorder(), shading:{ fill:color, type:ShadingType.CLEAR },
        width:{size:9360,type:WidthType.DXA}, margins:{top:160,bottom:160,left:300,right:300},
        children:[new Paragraph({ children:[
          new TextRun({text:`${num}  ${title}`, bold:true, color:C.white, size:28, font:'Arial'})
        ]})]
      })
    ]})]
  });
}

function subTitle(text, color=C.blue) {
  return new Table({
    columnWidths:[9360], margins:{top:0,bottom:0,left:0,right:0},
    rows:[new TableRow({ children:[
      new TableCell({
        borders: noCellBorder(), shading:{ fill:color, type:ShadingType.CLEAR },
        width:{size:9360,type:WidthType.DXA}, margins:{top:100,bottom:100,left:300,right:300},
        children:[new Paragraph({ children:[
          new TextRun({text, bold:true, color:C.white, size:22, font:'Arial'})
        ]})]
      })
    ]})]
  });
}

function qRow(no, question, answerRows=2, hint='') {
  const lines = [];
  for(let i=0;i<answerRows;i++) lines.push(new Paragraph({spacing:{before:0,after:0}, children:[new TextRun({text:'', size:22})]})) ;
  if(hint) lines.unshift(new Paragraph({spacing:{before:0,after:40},children:[new TextRun({text:hint,color:'888888',italics:true,size:18})]}));
  return new Table({
    columnWidths:[600,8760], margins:{top:60,bottom:60,left:120,right:120},
    rows:[new TableRow({children:[
      new TableCell({
        borders: cellBorder(), shading:{ fill:C.lightBl, type:ShadingType.CLEAR },
        width:{size:600,type:WidthType.DXA}, verticalAlign: VerticalAlign.CENTER,
        margins:{top:80,bottom:80,left:120,right:120},
        children:[new Paragraph({alignment:AlignmentType.CENTER, children:[new TextRun({text:`Q${no}`, bold:true, color:C.navy, size:22})]})]
      }),
      new TableCell({
        borders: cellBorder(), width:{size:8760,type:WidthType.DXA}, margins:{top:80,bottom:80,left:200,right:120},
        children:[
          new Paragraph({spacing:{before:0,after:60},children:[new TextRun({text:question,bold:true,size:22})]}),
          ...lines
        ]
      })
    ]})]
  });
}

function choiceRow(no, question, choices, hint='') {
  const choiceParagraphs = choices.map(c=>new Paragraph({spacing:{before:40,after:0}, children:[new TextRun({text:`☐  ${c}`, size:22})]}));
  if(hint) choiceParagraphs.unshift(new Paragraph({spacing:{before:0,after:40},children:[new TextRun({text:hint,color:'888888',italics:true,size:18})]}));
  return new Table({
    columnWidths:[600,8760], margins:{top:60,bottom:60,left:120,right:120},
    rows:[new TableRow({children:[
      new TableCell({
        borders: cellBorder(), shading:{ fill:C.lightBl, type:ShadingType.CLEAR },
        width:{size:600,type:WidthType.DXA}, verticalAlign: VerticalAlign.CENTER,
        margins:{top:80,bottom:80,left:120,right:120},
        children:[new Paragraph({alignment:AlignmentType.CENTER, children:[new TextRun({text:`Q${no}`, bold:true, color:C.navy, size:22})]})]
      }),
      new TableCell({
        borders: cellBorder(), width:{size:8760,type:WidthType.DXA}, margins:{top:80,bottom:80,left:200,right:120},
        children:[
          new Paragraph({spacing:{before:0,after:80},children:[new TextRun({text:question,bold:true,size:22})]}),
          ...choiceParagraphs,
          new Paragraph({spacing:{before:80,after:0},children:[new TextRun({text:'补充说明：_______________________________________________',size:20,color:'666666'})]}),
        ]
      })
    ]})]
  });
}

function matrixTable(label, items, color=C.navy) {
  const hdrCell = (text, w, bg=color) => new TableCell({
    borders: cellBorder(), shading:{fill:bg,type:ShadingType.CLEAR},
    width:{size:w,type:WidthType.DXA}, verticalAlign:VerticalAlign.CENTER,
    margins:{top:80,bottom:80,left:120,right:120},
    children:[new Paragraph({alignment:AlignmentType.CENTER,children:[new TextRun({text,bold:true,color:C.white,size:20})]})]
  });
  const dataCell = (text, w, bg=C.white) => new TableCell({
    borders: cellBorder(), shading:{fill:bg,type:ShadingType.CLEAR},
    width:{size:w,type:WidthType.DXA}, verticalAlign:VerticalAlign.CENTER,
    margins:{top:60,bottom:60,left:120,right:120},
    children:[new Paragraph({children:[new TextRun({text,size:20})]})]
  });
  const scoreCell = (w) => new TableCell({
    borders: cellBorder(), shading:{fill:C.gray1,type:ShadingType.CLEAR},
    width:{size:w,type:WidthType.DXA}, margins:{top:60,bottom:60,left:60,right:60},
    children:[new Paragraph({alignment:AlignmentType.CENTER,children:[new TextRun({text:'  ',size:20})]})]
  });

  const rows = [
    new TableRow({children:[
      hdrCell('功能/需求项',3960), hdrCell('重要性(1-5)',1800,C.blue),
      hdrCell('紧迫性(1-5)',1800,C.teal), hdrCell('备注',1800,C.orange)
    ]})
  ];
  items.forEach((item,i)=>{
    rows.push(new TableRow({children:[
      dataCell(item,3960, i%2===0?C.white:C.gray1),
      scoreCell(1800), scoreCell(1800), scoreCell(1800)
    ]}));
  });
  return [
    new Paragraph({spacing:{before:120,after:60},children:[new TextRun({text:label,bold:true,size:22,color:color})]}),
    new Table({columnWidths:[3960,1800,1800,1800],margins:{top:0,bottom:0,left:0,right:0},rows})
  ];
}

function infoTable(pairs) {
  const rows = pairs.map(([k,v])=>new TableRow({children:[
    new TableCell({
      borders:cellBorder(),shading:{fill:C.gray1,type:ShadingType.CLEAR},
      width:{size:2200,type:WidthType.DXA},margins:{top:80,bottom:80,left:150,right:150},
      children:[new Paragraph({children:[new TextRun({text:k,bold:true,size:22})]})]
    }),
    new TableCell({
      borders:cellBorder(),shading:{fill:C.white,type:ShadingType.CLEAR},
      width:{size:7160,type:WidthType.DXA},margins:{top:80,bottom:80,left:150,right:150},
      children:[new Paragraph({children:[new TextRun({text:v||'',size:22})]})]
    })
  ]}));
  return new Table({columnWidths:[2200,7160],margins:{top:0,bottom:0,left:0,right:0},rows});
}

// ── 文档生成逻辑 ─────────────────────────────────────────────
async function generateSurveyDoc(filename, title, content) {
  const doc = new Document({
    sections: [{
      properties: { page: { margin:{top:1080,right:1080,bottom:1080,left:1080} } },
      headers: { default: new Header({ children:[new Paragraph({
        alignment:AlignmentType.RIGHT, border:{bottom:{style:BorderStyle.SINGLE,size:4,color:C.navy}},
        children:[new TextRun({text:`志城集团 · ${title}`, size:18, color:'666666'})]
      })]}) },
      footers: { default: new Footer({ children:[new Paragraph({
        alignment:AlignmentType.CENTER,
        children:[new TextRun({text:'© 为爱科技（衢州）有限公司  |  本文档内容严格保密，仅供志城集团内部使用',size:16,color:'999999'})]
      })]}) },
      children: [
        new Paragraph({alignment:AlignmentType.CENTER, spacing:{before:400,after:400}, children:[
          new TextRun({text:'浙江志城房地产集团有限公司',bold:true,size:32,color:C.navy}),
          new TextRun({text:'\nAI 智能体矩阵调研表单',bold:true,size:40,color:C.navy})
        ]}),
        sectionHeader(filename.split('.')[0], title, C.navy),
        blank(),
        subTitle('填写基本信息', C.navy),
        blank(),
        infoTable([['填表人姓名',''],['部门/职位',''],['填表日期','']]),
        blank(),
        ...content
      ]
    }]
  });
  const buf = await Packer.toBuffer(doc);
  fs.writeFileSync(path.join('/Users/yanghui/Desktop/志城智能体矩阵', filename), buf);
  console.log(`✅ ${filename} 生成完毕`);
}

// ── 章节定义 ─────────────────────────────────────────────
const tasks = [
  // 1. CEO战略层
  {
    file: '01_CEO战略层调研(郑总专用).docx',
    title: '第一部分：CEO 战略层调研',
    content: [
      subTitle('A. 核心经营理念'), blank(),
      qRow(1,'请用3-5句话描述您的核心经营理念。（例如：稳健优先？还是机会优先？）',3), blank(),
      choiceRow(2,'您的决策风格更倾向于哪种？',['数据驱动','直觉优先','两者结合']), blank(),
      qRow(3,'您认为志城目前最核心的竞争优势是什么？',3), blank(),
      subTitle('B. 业务优先级'), blank(),
      ...matrixTable('请对以下业务板块的战略重要性和当前紧迫性进行评分：',
        ['房产开发','物业管理','商业运营','金融投资','蒙古国地产项目','AI数字化转型']),
      blank(),
      qRow(4,'未来3年，您希望公司最大的变化是什么？',3),
    ]
  },
  // 2. 财务部门
  {
    file: '02_财务部门调研.docx',
    title: '第二部分：财务部门调研',
    content: [
      subTitle('A. 当前痛点'), blank(),
      ...matrixTable('以下财务工作项，哪些最耗时、最容易出错？',
        ['发票录入','报关单整理','入库/出库单制作','用友T+录入','中蒙对账','财务报表编制']),
      blank(),
      qRow(1,'请描述发票数据录入用友T+的完整流程。',4), blank(),
      choiceRow(2,'您最希望AI自动化的环节是：',['发票自动解析','报关单自动解析','自动对账','用友T+自动导入']),
    ]
  },
  // 3. 采购部门
  {
    file: '03_采购部门调研.docx',
    title: '第三部分：采购部门调研',
    content: [
      subTitle('A. 采购流程与挑战'), blank(),
      ...matrixTable('以下采购环节，哪些最耗人力？',
        ['供应商比价','合同起草','物流跟踪','入库验收','付款对账']),
      blank(),
      qRow(1,'目前公司采购审批的权限划分是怎样的？',3), blank(),
      choiceRow(2,'您最希望AI采购官做什么？',['阿里巴巴自动比价','自动合同起草','物流异常预警']),
    ]
  },
  // 4. 销售/营销部门
  {
    file: '04_销售营销部门调研.docx',
    title: '第四部分：销售与营销部门调研',
    content: [
      subTitle('A. 市场与去化'), blank(),
      qRow(1,'志城主力客群（100㎡/170万）的画像及购房动机。',3), blank(),
      qRow(2,'目前最大的去化障碍是什么？',2), blank(),
      choiceRow(3,'AI营销官最迫切的功能：',['客户画像自动分析','置业方案生成','竞品监控','营销文案生成']),
    ]
  },
  // 5. 物业管理
  {
    file: '05_物业管理部门调研.docx',
    title: '第五部分：物业管理部门调研',
    content: [
      subTitle('A. 物业运营挑战'), blank(),
      ...matrixTable('耗时工作评分：', ['物业费催缴','业主报修响应','设备巡检','投诉处理']),
      blank(),
      choiceRow(1,'希望AI物业官解决的问题：',['自动催费统计','智能报修派单','业主意愿调查','月度报告自动生成']),
    ]
  },
  // 6. 行政/人事
  {
    file: '06_行政人事部门调研.docx',
    title: '第六部分：行政与人事部门调研',
    content: [
      subTitle('A. 提效需求'), blank(),
      ...matrixTable('工作量评分：', ['考勤统计','简历筛选','证照管理','会议整理']),
      blank(),
      choiceRow(1,'AI行政官优先功能：',['简历自动筛选','考勤报表自动生成','证照到期预警','行政采购自动审批']),
    ]
  },
  // 7. 蒙古业务
  {
    file: '07_蒙古国业务专项调研.docx',
    title: '第七部分：蒙古国业务专项调研',
    content: [
      subTitle('A. 跨境挑战'), blank(),
      qRow(1,'描述蒙古业务目前的换汇及结汇路径。',3), blank(),
      choiceRow(2,'主要挑战：',['蒙文识别','汇率换算繁琐','中蒙对账周期长','口岸物流跟踪']),
      blank(),
      qRow(3,'Dayansoft导出的数据通常包含哪些核心字段？',2),
    ]
  },
  // 8. IT/数字化
  {
    file: '08_IT数字化基础调研.docx',
    title: '第八部分：IT 与数字化基础调研',
    content: [
      subTitle('A. 系统现状'), blank(),
      qRow(1,'各部门之间有哪些数据需要手工搬运？',3), blank(),
      choiceRow(2,'对AI集成的顾虑：',['数据安全','接口开放性','使用成本','出错风险']),
      blank(),
      qRow(3,'用友T+系统的集成支持情况说明。',2),
    ]
  }
];

// 执行
(async () => {
  for (const t of tasks) {
    await generateSurveyDoc(t.file, t.title, t.content);
  }
  console.log('\n🎉 所有部门调研文档已全部生成至桌面！');
})();
