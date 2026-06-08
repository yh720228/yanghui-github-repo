const {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell,
  Header, Footer, AlignmentType, HeadingLevel, BorderStyle, WidthType,
  ShadingType, VerticalAlign, PageNumber, LevelFormat, PageBreak
} = require('docx');
const fs = require('fs');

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

// ── 工具函数 ────────────────────────────────────────────────
function h(text, level=1) {
  return new Paragraph({ heading: level===1?HeadingLevel.HEADING_1:level===2?HeadingLevel.HEADING_2:HeadingLevel.HEADING_3, children:[new TextRun(text)] });
}
function p(text, opts={}) {
  return new Paragraph({ spacing:{before:80,after:80}, children:[new TextRun({text, ...opts})] });
}
function blank() { return new Paragraph({ children:[new TextRun('')] }); }
function pb() { return new Paragraph({ children:[new PageBreak()] }); }

// 章节标题块（带色条背景）
function sectionTitle(num, title, color=C.navy) {
  return new Table({
    columnWidths:[9360],
    margins:{top:0,bottom:0,left:0,right:0},
    rows:[new TableRow({ children:[
      new TableCell({
        borders: noCellBorder(),
        shading:{ fill:color, type:ShadingType.CLEAR },
        width:{size:9360,type:WidthType.DXA},
        margins:{top:160,bottom:160,left:300,right:300},
        children:[new Paragraph({ children:[
          new TextRun({text:`${num}  ${title}`, bold:true, color:C.white, size:28, font:'Arial'})
        ]})]
      })
    ]})]
  });
}

// 子章节标题
function subTitle(text, color=C.blue) {
  return new Table({
    columnWidths:[9360],
    margins:{top:0,bottom:0,left:0,right:0},
    rows:[new TableRow({ children:[
      new TableCell({
        borders: noCellBorder(),
        shading:{ fill:color, type:ShadingType.CLEAR },
        width:{size:9360,type:WidthType.DXA},
        margins:{top:100,bottom:100,left:300,right:300},
        children:[new Paragraph({ children:[
          new TextRun({text, bold:true, color:C.white, size:22, font:'Arial'})
        ]})]
      })
    ]})]
  });
}

// 问题行（带编号+答题框）
function qRow(no, question, answerRows=2, hint='') {
  const lines = [];
  for(let i=0;i<answerRows;i++) lines.push(
    new Paragraph({spacing:{before:0,after:0}, children:[new TextRun({text:'', size:22})]})
  );
  if(hint) lines.unshift(new Paragraph({spacing:{before:0,after:40},children:[new TextRun({text:hint,color:'888888',italics:true,size:18})]}));
  return new Table({
    columnWidths:[600,8760],
    margins:{top:60,bottom:60,left:120,right:120},
    rows:[new TableRow({children:[
      new TableCell({
        borders: cellBorder(),
        shading:{ fill:C.lightBl, type:ShadingType.CLEAR },
        width:{size:600,type:WidthType.DXA},
        verticalAlign: VerticalAlign.CENTER,
        margins:{top:80,bottom:80,left:120,right:120},
        children:[new Paragraph({alignment:AlignmentType.CENTER, children:[
          new TextRun({text:`Q${no}`, bold:true, color:C.navy, size:22, font:'Arial'})
        ]})]
      }),
      new TableCell({
        borders: cellBorder(),
        width:{size:8760,type:WidthType.DXA},
        margins:{top:80,bottom:80,left:200,right:120},
        children:[
          new Paragraph({spacing:{before:0,after:60},children:[new TextRun({text:question,bold:true,size:22,font:'Arial'})]}),
          ...lines
        ]
      })
    ]})]
  });
}

// 选择题行
function choiceRow(no, question, choices, hint='') {
  const choiceParagraphs = choices.map(c=>
    new Paragraph({spacing:{before:40,after:0}, children:[new TextRun({text:`☐  ${c}`, size:22})]})
  );
  if(hint) choiceParagraphs.unshift(new Paragraph({spacing:{before:0,after:40},children:[new TextRun({text:hint,color:'888888',italics:true,size:18})]}));
  return new Table({
    columnWidths:[600,8760],
    margins:{top:60,bottom:60,left:120,right:120},
    rows:[new TableRow({children:[
      new TableCell({
        borders: cellBorder(),
        shading:{ fill:C.lightBl, type:ShadingType.CLEAR },
        width:{size:600,type:WidthType.DXA},
        verticalAlign: VerticalAlign.CENTER,
        margins:{top:80,bottom:80,left:120,right:120},
        children:[new Paragraph({alignment:AlignmentType.CENTER, children:[
          new TextRun({text:`Q${no}`, bold:true, color:C.navy, size:22, font:'Arial'})
        ]})]
      }),
      new TableCell({
        borders: cellBorder(),
        width:{size:8760,type:WidthType.DXA},
        margins:{top:80,bottom:80,left:200,right:120},
        children:[
          new Paragraph({spacing:{before:0,after:80},children:[new TextRun({text:question,bold:true,size:22,font:'Arial'})]}),
          ...choiceParagraphs,
          new Paragraph({spacing:{before:80,after:0},children:[new TextRun({text:'补充说明：_______________________________________________',size:20,color:'666666'})]}),
        ]
      })
    ]})]
  });
}

// 矩阵评分表（重要性×紧迫性）
function matrixTable(label, items) {
  const hdrCell = (text, w, bg=C.navy) => new TableCell({
    borders: cellBorder(), shading:{fill:bg,type:ShadingType.CLEAR},
    width:{size:w,type:WidthType.DXA}, verticalAlign:VerticalAlign.CENTER,
    margins:{top:80,bottom:80,left:120,right:120},
    children:[new Paragraph({alignment:AlignmentType.CENTER,children:[new TextRun({text,bold:true,color:C.white,size:20,font:'Arial'})]})]
  });
  const dataCell = (text, w, bg=C.white) => new TableCell({
    borders: cellBorder(), shading:{fill:bg,type:ShadingType.CLEAR},
    width:{size:w,type:WidthType.DXA}, verticalAlign:VerticalAlign.CENTER,
    margins:{top:60,bottom:60,left:120,right:120},
    children:[new Paragraph({children:[new TextRun({text,size:20})]})]
  });
  const scoreCell = (w) => new TableCell({
    borders: cellBorder(), shading:{fill:C.gray1,type:ShadingType.CLEAR},
    width:{size:w,type:WidthType.DXA},
    margins:{top:60,bottom:60,left:60,right:60},
    children:[new Paragraph({alignment:AlignmentType.CENTER,children:[new TextRun({text:'  ',size:20})]})]
  });

  const rows = [
    new TableRow({children:[
      hdrCell('功能/需求项',3960), hdrCell('重要性\n（1-5分）',1800,C.blue),
      hdrCell('紧迫性\n（1-5分）',1800,C.teal), hdrCell('备注',1800,C.orange)
    ]})
  ];
  items.forEach((item,i)=>{
    rows.push(new TableRow({children:[
      dataCell(item,3960, i%2===0?C.white:C.gray1),
      scoreCell(1800), scoreCell(1800), scoreCell(1800)
    ]}));
  });
  return [
    new Paragraph({spacing:{before:120,after:60},children:[new TextRun({text:label,bold:true,size:22,font:'Arial',color:C.navy})]}),
    new Table({columnWidths:[3960,1800,1800,1800],margins:{top:0,bottom:0,left:0,right:0},rows})
  ];
}

// 信息填写表（两列key-value）
function infoTable(pairs) {
  const rows = pairs.map(([k,v])=>new TableRow({children:[
    new TableCell({
      borders:cellBorder(),shading:{fill:C.gray1,type:ShadingType.CLEAR},
      width:{size:2200,type:WidthType.DXA},margins:{top:80,bottom:80,left:150,right:150},
      children:[new Paragraph({children:[new TextRun({text:k,bold:true,size:22,font:'Arial'})]})]
    }),
    new TableCell({
      borders:cellBorder(),shading:{fill:C.white,type:ShadingType.CLEAR},
      width:{size:7160,type:WidthType.DXA},margins:{top:80,bottom:80,left:150,right:150},
      children:[new Paragraph({children:[new TextRun({text:v||'',size:22})]})]
    })
  ]}));
  return new Table({columnWidths:[2200,7160],margins:{top:0,bottom:0,left:0,right:0},rows});
}

// ── 文档正文 ────────────────────────────────────────────────
const children = [];

// ====== 封面 ======
children.push(
  blank(),blank(),blank(),blank(),
  new Table({columnWidths:[9360],rows:[new TableRow({children:[new TableCell({
    borders:noCellBorder(),shading:{fill:C.navy,type:ShadingType.CLEAR},
    width:{size:9360,type:WidthType.DXA},margins:{top:400,bottom:400,left:400,right:400},
    children:[
      new Paragraph({alignment:AlignmentType.CENTER,spacing:{before:200,after:200},children:[new TextRun({text:'浙江志城房地产集团有限公司',bold:true,color:C.white,size:40,font:'Arial'})]}),
      new Paragraph({alignment:AlignmentType.CENTER,spacing:{before:0,after:200},children:[new TextRun({text:'AI 智能体矩阵升级项目',bold:true,color:C.goldLt,size:48,font:'Arial'})]}),
      new Paragraph({alignment:AlignmentType.CENTER,spacing:{before:0,after:200},children:[new TextRun({text:'全员需求调研表单',bold:true,color:C.white,size:56,font:'Arial'})]}),
      new Paragraph({alignment:AlignmentType.CENTER,spacing:{before:100,after:100},children:[new TextRun({text:'──────────────────────────────',color:C.gold,size:24})]}),
      new Paragraph({alignment:AlignmentType.CENTER,spacing:{before:100,after:60},children:[new TextRun({text:'调研单位：为爱科技（衢州）有限公司',color:C.lightBl,size:22})]}),
      new Paragraph({alignment:AlignmentType.CENTER,spacing:{before:60,after:60},children:[new TextRun({text:'填表日期：        年       月       日',color:C.lightBl,size:22})]}),
      new Paragraph({alignment:AlignmentType.CENTER,spacing:{before:60,after:200},children:[new TextRun({text:'填表人：                    　部门：',color:C.lightBl,size:22})]}),
    ]
  })]})]}),
  blank(),
  new Table({columnWidths:[9360],rows:[new TableRow({children:[new TableCell({
    borders:cellBorder('FFCC00'),shading:{fill:C.goldLt,type:ShadingType.CLEAR},
    width:{size:9360,type:WidthType.DXA},margins:{top:200,bottom:200,left:300,right:300},
    children:[
      new Paragraph({spacing:{before:80,after:80},children:[new TextRun({text:'📋 填写说明',bold:true,size:24,font:'Arial',color:C.navy})]}),
      new Paragraph({spacing:{before:40,after:40},children:[new TextRun({text:'1. 本表单将用于为贵司设计专属AI智能体矩阵，请尽量详细填写，信息越详尽，设计越精准。',size:20})]}),
      new Paragraph({spacing:{before:40,after:40},children:[new TextRun({text:'2. 表单分为【CEO战略层】和【各部门执行层】两大部分，请对应岗位人员分别填写。',size:20})]}),
      new Paragraph({spacing:{before:40,after:40},children:[new TextRun({text:'3. 选择题请在☐内打✓；问答题请在空白处填写；评分题按1-5分评定（1=最低，5=最高）。',size:20})]}),
      new Paragraph({spacing:{before:40,after:40},children:[new TextRun({text:'4. 所有信息仅用于智能体设计，严格保密，不对外披露。',size:20})]}),
      new Paragraph({spacing:{before:40,after:80},children:[new TextRun({text:'5. 如有疑问，请联系AI顾问（为爱科技）进行说明。',size:20})]}),
    ]
  })]})]}),
  pb()
);

// ====== 目录页 ======
children.push(
  new Paragraph({heading:HeadingLevel.HEADING_1,pageBreakBefore:false,children:[new TextRun('目  录')]}),
  blank(),
  ...['第一部分：CEO战略层调研（郑总专用）','第二部分：财务部门调研','第三部分：采购部门调研','第四部分：销售/营销部门调研','第五部分：物业管理部门调研','第六部分：行政/人事部门调研','第七部分：蒙古国业务专项调研','第八部分：IT/数字化基础调研'].map((t,i)=>
    new Paragraph({spacing:{before:80,after:80},children:[new TextRun({text:`${i+1}.  ${t}`,size:22,font:'Arial'})]})),
  pb()
);

// ══════════════════════════════════════════════════════════
// 第一部分：CEO 战略层
// ══════════════════════════════════════════════════════════
children.push(sectionTitle('第一部分','CEO 战略层调研（郑总专用）',C.navy), blank());

children.push(subTitle('A. 基本信息', C.navy), blank());
children.push(infoTable([
  ['填表人姓名',''],['职位/头衔',''],['直接汇报对象',''],['公司成立年份',''],['员工总人数（大概）',''],
]), blank());

children.push(subTitle('B. 核心经营理念', C.navy), blank());
children.push(
  qRow(1,'请用3-5句话描述您的核心经营理念。（例如：稳健优先？还是机会优先？）',3,'请自由表达，没有标准答案'),
  blank(),
  choiceRow(2,'您的决策风格更倾向于哪种？',['数据驱动（先看数字再决策）','直觉优先（感觉对了再验证）','两者结合（数据支撑直觉）'],'可多选'),
  blank(),
  choiceRow(3,'重大决策时，您更倾向于：',['独断（自己决定）','少数核心人商议','集体讨论后拍板','外部专家意见为主'],'可多选'),
  blank(),
  qRow(4,'您认为志城目前最核心的竞争优势是什么？请排序（第1位最重要）',3,'如：地段资源/政府关系/产品品质/团队执行/资金实力/品牌口碑'),
  blank(),
  qRow(5,'您最不能接受的风险类型是什么？（如资金断链、声誉危机、法律纠纷等）请列举并说明原因',3),
  blank()
);

children.push(subTitle('C. 业务战略与优先级', C.navy), blank());
children.push(
  ...matrixTable('请对以下业务板块的战略重要性和当前紧迫性进行评分（1-5分）：',
    ['房产开发（衢州本地）','物业管理','商业运营','金融投资','蒙古国地产项目','AI数字化转型']),
  blank(),
  qRow(6,'未来3年，您希望公司最大的变化是什么？（业务结构/规模/利润/品牌/其他）',3),
  blank(),
  qRow(7,'目前您个人花最多精力在哪3件事上？哪3件事是您最想"解放双手"的？',3,'请分别列出：最花精力的：_____ 最想授权/自动化的：_____'),
  blank()
);

children.push(subTitle('D. 对 AI 智能体的期望', C.navy), blank());
children.push(
  choiceRow(8,'您对AI赋能的整体态度是：',['AI是战略核心工具，要全面推进','AI是效率工具，先在几个部门试点','AI是辅助手段，不影响核心业务','还在观察，保持谨慎'],'单选'),
  blank(),
  qRow(9,'如果有一个"AI分身"可以7×24小时替您处理事务，您最希望它做哪3件事？',3,'优先级请排序'),
  blank(),
  qRow(10,'您最担心AI带来的问题是什么？（如数据安全、决策失误、员工排斥、信息泄露等）',2),
  blank(),
  qRow(11,'您希望AI系统多久向您汇报一次公司整体运营情况？汇报形式偏好？',2,'如：每日早报/每周简报/随时可查/飞书推送/语音播报'),
  blank(),
  qRow(12,'郑总补充说明（任何您认为重要但前面没涵盖的内容）',4),
  blank(), pb()
);

// ══════════════════════════════════════════════════════════
// 第二部分：财务部门
// ══════════════════════════════════════════════════════════
children.push(sectionTitle('第二部分','财务部门调研',C.teal), blank());

children.push(subTitle('A. 部门基本情况', C.teal), blank());
children.push(infoTable([
  ['填表人姓名',''],['职位',''],['财务团队人数',''],['主要使用的财务软件','用友T+（已知）+ ______'],
  ['每月平均处理发票数量（大概）',''],['每月平均处理报关单数量',''],['是否负责蒙古国账务','☐是   ☐否   ☐部分负责'],
]), blank());

children.push(subTitle('B. 当前痛点', C.teal), blank());
children.push(
  ...matrixTable('以下财务工作项，哪些最耗时、最容易出错？（请评分）',
    ['电子发票录入（PDF→系统）','报关单数据整理','入库单/出库单制作','用友T+数据录入','中蒙汇率换算与对账','月度财务报表编制','税务申报准备','合同台账管理','费用报销审核','银行流水核对']),
  blank(),
  qRow(13,'请描述一次最让您头疼的财务处理场景（越具体越好）',3,'例如：蒙古那边发来的数据格式混乱，需要手工重新整理...'),
  blank(),
  qRow(14,'发票或报关单数据录入用友T+，目前的完整流程是怎样的？（请逐步描述）',4,'如：收到PDF→打印→手工录入→主管审核→导入系统'),
  blank()
);

children.push(subTitle('C. AI 智能体需求', C.teal), blank());
children.push(
  choiceRow(15,'您最希望AI自动化的财务环节是：',['发票PDF自动提取→入库单','报关单PDF自动提取→出库单','自动核对发票与报关单','中蒙汇率自动换算','自动生成月度对账报告','用友T+自动导入','其他（请在补充说明填写）'],'可多选'),
  blank(),
  qRow(16,'用友T+系统的Excel导入模板，目前有几种格式？是否有固定模板文件？',2,'如有模板，请提供文件'),
  blank(),
  qRow(17,'蒙古方（Dayansoft）发过来的数据，通常是什么格式？包含哪些字段？',2,'如：Excel/截图/邮件文字；字段：日期/金额/货物名称...'),
  blank(),
  qRow(18,'财务部门补充说明',3),
  blank(), pb()
);

// ══════════════════════════════════════════════════════════
// 第三部分：采购部门
// ══════════════════════════════════════════════════════════
children.push(sectionTitle('第三部分','采购部门调研',C.blue), blank());

children.push(subTitle('A. 部门基本情况', C.blue), blank());
children.push(infoTable([
  ['填表人姓名',''],['职位',''],['采购团队人数',''],['年采购总金额（大概）',''],
  ['主要采购品类',''],['主要供应商数量',''],['是否有固定供应商名录','☐是   ☐否'],
  ['是否使用阿里巴巴等电商采购平台','☐是（平台：_____）   ☐否'],
]), blank());

children.push(subTitle('B. 当前采购流程', C.blue), blank());
children.push(
  qRow(19,'请描述一次完整的采购流程（从需求提出到货物入库）',4,'如：部门申请→采购询价→比价→下单→入库→付款'),
  blank(),
  ...matrixTable('以下采购环节，哪些最耗时/最容易出问题？',
    ['供应商寻源与比价','采购申请审批','合同/订单起草','物流跟踪','入库验收','付款对账','供应商档案管理','采购数据分析/报表']),
  blank()
);

children.push(subTitle('C. AI 智能体需求', C.blue), blank());
children.push(
  choiceRow(20,'您最希望AI采购官能做什么？',['自动在阿里巴巴比价并推荐最优供应商','自动起草采购订单/合同','自动跟踪物流并提醒异常','自动生成采购分析报告','协助供应商资质评估','自动提醒付款节点','其他（请补充说明）'],'可多选'),
  blank(),
  qRow(21,'目前采购审批流程是怎样的？谁有哪个金额的审批权限？',2,'如：5万以下部门经理批，5-20万总监批，20万以上郑总批'),
  blank(),
  qRow(22,'采购部门补充说明',3),
  blank(), pb()
);

// ══════════════════════════════════════════════════════════
// 第四部分：销售/营销部门
// ══════════════════════════════════════════════════════════
children.push(sectionTitle('第四部分','销售 / 营销部门调研',C.orange), blank());

children.push(subTitle('A. 部门基本情况', C.orange), blank());
children.push(infoTable([
  ['填表人姓名',''],['职位',''],['销售团队人数',''],['当前在售项目',''],
  ['主力产品定位','约100㎡ / 170万元段位（请修正或补充）'],
  ['主要获客渠道','☐线下售楼处  ☐中介  ☐线上广告  ☐老带新  ☐其他'],
  ['年度销售目标',''],['当前去化率（大概）',''],
]), blank());

children.push(subTitle('B. 客户与市场', C.orange), blank());
children.push(
  qRow(23,'您认为志城主力客群的画像是什么？（年龄/职业/购房动机/决策周期）',3,'越具体越好，这将影响AI营销策略的精准度'),
  blank(),
  qRow(24,'目前最大的去化障碍是什么？（价格/地段/配套/竞品/信心/其他）',2),
  blank(),
  choiceRow(25,'您希望AI营销官能帮您做什么？',['自动分析来访客户画像','生成个性化置业方案','自动跟进意向客户（短信/飞书/电话提醒）','竞品动态监控与报告','衢州楼市政策实时播报','自动生成销售数据日报/周报','生成营销内容（朋友圈文案/视频脚本）','其他'],'可多选'),
  blank(),
  qRow(26,'选房天机APP目前的使用情况如何？客户反馈如何？',2,'如有问题或改进建议请详细描述'),
  blank(),
  qRow(27,'销售/营销部门补充说明',3),
  blank(), pb()
);

// ══════════════════════════════════════════════════════════
// 第五部分：物业管理
// ══════════════════════════════════════════════════════════
children.push(sectionTitle('第五部分','物业管理部门调研',C.teal), blank());

children.push(subTitle('A. 部门基本情况', C.teal), blank());
children.push(infoTable([
  ['填表人姓名',''],['职位',''],['物业团队人数',''],['管理小区/项目数量',''],
  ['管理总户数（大概）',''],['物业费收缴率（大概）',''],['主要使用的物业管理软件',''],
]), blank());

children.push(subTitle('B. 痛点与需求', C.teal), blank());
children.push(
  ...matrixTable('以下物业工作，哪些最耗人力/最容易出问题？',
    ['物业费催缴与统计','业主报修响应与跟踪','设备巡检记录','访客/车辆管理','业主投诉处理','日常巡逻记录','供应商（保洁/安保）管理','月度物业报告']),
  blank(),
  choiceRow(28,'您最希望AI物业官能做什么？',['自动催收物业费并统计欠费','自动派单处理业主报修','设备维护周期提醒','业主满意度自动调查','生成物业月度运营报告','自动回复业主常见问题（FAQ Bot）','其他'],'可多选'),
  blank(),
  qRow(29,'物业管理部门补充说明',3),
  blank(), pb()
);

// ══════════════════════════════════════════════════════════
// 第六部分：行政/人事
// ══════════════════════════════════════════════════════════
children.push(sectionTitle('第六部分','行政 / 人事部门调研',C.blue), blank());

children.push(subTitle('A. 部门基本情况', C.blue), blank());
children.push(infoTable([
  ['填表人姓名',''],['职位',''],['行政/人事团队人数',''],['公司总员工数',''],
  ['是否使用HR系统','☐是（系统名称：_____）   ☐否，用Excel管理'],
  ['考勤方式','☐钉钉  ☐企业微信  ☐飞书  ☐打卡机  ☐其他'],
]), blank());

children.push(subTitle('B. 痛点与需求', C.blue), blank());
children.push(
  ...matrixTable('以下行政/人事工作，哪些最占用时间？',
    ['员工考勤统计','薪资核算','招聘筛选简历','员工培训记录','合同/档案管理','行政采购（办公用品等）','会议室预订/接待安排','证照/资质证书到期提醒']),
  blank(),
  choiceRow(30,'您最希望AI行政官能做什么？',['自动统计考勤并生成报表','自动筛选简历并推荐候选人','员工生日/合同到期提醒','公文起草与格式检查','证照到期预警','行政采购申请自动审批','会议记录自动整理','其他'],'可多选'),
  blank(),
  qRow(31,'行政/人事部门补充说明',3),
  blank(), pb()
);

// ══════════════════════════════════════════════════════════
// 第七部分：蒙古国业务专项
// ══════════════════════════════════════════════════════════
children.push(sectionTitle('第七部分','蒙古国业务专项调研',C.orange), blank());
children.push(new Table({columnWidths:[9360],rows:[new TableRow({children:[new TableCell({
  borders:cellBorder('C9A227'),shading:{fill:C.goldLt,type:ShadingType.CLEAR},
  width:{size:9360,type:WidthType.DXA},margins:{top:120,bottom:120,left:200,right:200},
  children:[new Paragraph({children:[new TextRun({text:'⚠️ 此部分由负责蒙古业务的相关人员填写，可由郑总或财务/采购负责人填写。',size:20,italics:true,color:C.orange})]})]
})]})]}), blank());

children.push(
  infoTable([
    ['填表人',''],['负责蒙古业务的团队人数',''],['蒙古合作方','BURD CONSTRUCTION GER AREA REDEVELOPMENT LLC（请确认或补充）'],
    ['项目所在地','扎门乌德 / 其他：'],['项目启动时间',''],['预计完工时间',''],
    ['货物口岸','二连浩特公路口岸（请确认）'],['报关代理','内蒙古速达通国际货运代理（请确认）'],
  ]),
  blank(),
  qRow(32,'蒙古业务的资金结算路径是怎样的？（人民币→蒙图的换汇流程）',3,'如：国内转账→境外账户→当地银行；或现金结算；或第三方结算'),
  blank(),
  qRow(33,'蒙古方发来的财务数据（Dayansoft导出或其他格式），通常包含哪些字段？是否有蒙文？',2,'请描述字段：日期/金额/货物名称/供应商/税额等；是否含蒙古文'),
  blank(),
  choiceRow(34,'蒙古业务目前最大的数据处理挑战是：',['蒙文识别困难','汇率换算繁琐','中蒙两侧数据格式不一致','对账周期长，容易积压','付款节点不清晰，容易逾期','政策/法规变化频繁难以跟踪','其他'],'可多选'),
  blank(),
  qRow(35,'您希望AI蒙古专员能替您解决哪3个最迫切的问题？',3,'请按优先级排序'),
  blank(),
  qRow(36,'蒙古业务目前的月均交易金额（大概）和主要货物类别是什么？',2),
  blank(),
  qRow(37,'蒙古业务专项补充说明',3),
  blank(), pb()
);

// ══════════════════════════════════════════════════════════
// 第八部分：IT/数字化基础
// ══════════════════════════════════════════════════════════
children.push(sectionTitle('第八部分','IT / 数字化基础调研',C.navy), blank());
children.push(new Table({columnWidths:[9360],rows:[new TableRow({children:[new TableCell({
  borders:cellBorder(),shading:{fill:C.lightBl,type:ShadingType.CLEAR},
  width:{size:9360,type:WidthType.DXA},margins:{top:120,bottom:120,left:200,right:200},
  children:[new Paragraph({children:[new TextRun({text:'此部分由IT负责人或郑总本人填写，是AI系统集成的重要技术依据。',size:20,italics:true,color:C.navy})]})]
})]})]}), blank());

children.push(
  infoTable([
    ['IT/数字化负责人',''],['IT团队规模',''],
    ['即时通讯工具','☐飞书  ☐钉钉  ☐企业微信  ☐微信群  ☐其他'],
    ['国内财务系统','用友T+（请填写版本号）：'],
    ['蒙古财务系统','Dayansoft（请确认版本及导出格式支持情况）：'],
    ['CRM/客户管理系统','☐有（系统名称：_____）  ☐无，用Excel/微信管理'],
    ['物业管理系统','☐有（系统名称：_____）  ☐无'],
    ['OA/审批系统','☐有（系统名称：_____）  ☐无，线下审批'],
    ['服务器/云资源','☐阿里云  ☐腾讯云  ☐华为云  ☐私有服务器  ☐无'],
    ['数据存储方式','☐云盘（品牌：_____）  ☐本地服务器  ☐个人电脑  ☐混合'],
  ]),
  blank(),
  choiceRow(38,'公司整体数字化水平自评：',['初级（主要用Excel/微信）','中级（有几个软件系统，但各自独立）','中高级（有统一平台，部分打通）','高级（有统一中台，数据流通顺畅）'],'单选'),
  blank(),
  qRow(39,'各系统之间目前有哪些数据是手工搬运的？（最耗时的数据搬运场景）',3,'如：从财务系统导出Excel，再手工录入OA系统'),
  blank(),
  choiceRow(40,'AI系统对接方面，您最担心的问题是：',['数据安全与隐私保护','现有系统接口开放性差（难对接）','员工学习使用成本','AI出错带来的损失','IT维护成本','其他'],'可多选'),
  blank(),
  qRow(41,'用友T+系统是否有接口文档或API支持？是否联系过用友官方确认集成方式？',2),
  blank(),
  qRow(42,'IT/数字化基础补充说明（任何您认为AI集成必须了解的系统信息）',4),
  blank()
);

// ====== 结尾页 ======
children.push(pb(),
  new Table({columnWidths:[9360],rows:[new TableRow({children:[new TableCell({
    borders:cellBorder('1F3864'),shading:{fill:C.navy,type:ShadingType.CLEAR},
    width:{size:9360,type:WidthType.DXA},margins:{top:300,bottom:300,left:400,right:400},
    children:[
      new Paragraph({alignment:AlignmentType.CENTER,spacing:{before:100,after:100},children:[new TextRun({text:'感谢您的配合！',bold:true,color:C.white,size:36,font:'Arial'})]}),
      new Paragraph({alignment:AlignmentType.CENTER,spacing:{before:60,after:60},children:[new TextRun({text:'您的每一个回答都将直接影响AI智能体矩阵的设计精准度',color:C.lightBl,size:22})]}),
      new Paragraph({alignment:AlignmentType.CENTER,spacing:{before:60,after:60},children:[new TextRun({text:'让我们一起，把志城打造成衢州最智能的地产集团',color:C.gold,size:24,bold:true})]}),
      new Paragraph({alignment:AlignmentType.CENTER,spacing:{before:100,after:60},children:[new TextRun({text:'──────────────────────────────',color:C.blue,size:22})]}),
      new Paragraph({alignment:AlignmentType.CENTER,spacing:{before:60,after:60},children:[new TextRun({text:'AI顾问：为爱科技（衢州）有限公司',color:C.lightBl,size:20})]}),
      new Paragraph({alignment:AlignmentType.CENTER,spacing:{before:40,after:100},children:[new TextRun({text:'统一社会信用代码：91330803MAED06WA6B',color:C.lightBl,size:18})]}),
    ]
  })]})]}),
);

// ── 构建文档 ─────────────────────────────────────────────
const SKILL_DIR = '/Users/yanghui/.accio/accounts/7083156762/agents/DID-F456DA-2B0D4C/agent-core/skills/docx';

const doc = new Document({
  styles: {
    default: { document: { run: { font: 'Arial', size: 22 } } },
    paragraphStyles: [
      { id:'Heading1', name:'Heading 1', basedOn:'Normal', next:'Normal', quickFormat:true,
        run:{ size:36, bold:true, color:C.navy, font:'Arial' },
        paragraph:{ spacing:{before:280,after:160}, outlineLevel:0 } },
      { id:'Heading2', name:'Heading 2', basedOn:'Normal', next:'Normal', quickFormat:true,
        run:{ size:28, bold:true, color:C.blue, font:'Arial' },
        paragraph:{ spacing:{before:200,after:120}, outlineLevel:1 } },
    ]
  },
  numbering: { config: [
    { reference:'bullet-list', levels:[{ level:0, format:LevelFormat.BULLET, text:'•',
      alignment:AlignmentType.LEFT, style:{paragraph:{indent:{left:360,hanging:180}}} }] }
  ]},
  sections: [{
    properties: { page: { margin:{top:1080,right:1080,bottom:1080,left:1080} } },
    headers: { default: new Header({ children:[new Paragraph({
      alignment:AlignmentType.RIGHT,
      border:{bottom:{style:BorderStyle.SINGLE,size:4,color:C.navy}},
      children:[
        new TextRun({text:'志城集团 · AI智能体矩阵 · 全员需求调研表单', size:18, color:'666666'}),
        new TextRun({text:'   第', size:18, color:'666666'}),
        new TextRun({children:[PageNumber.CURRENT], size:18, color:'666666'}),
        new TextRun({text:'页', size:18, color:'666666'}),
      ]
    })]}) },
    footers: { default: new Footer({ children:[new Paragraph({
      alignment:AlignmentType.CENTER,
      children:[new TextRun({text:'© 为爱科技（衢州）有限公司  |  本文档内容严格保密，仅供志城集团内部使用',size:16,color:'999999'})]
    })]}) },
    children
  }]
});

Packer.toBuffer(doc).then(buf => {
  fs.writeFileSync('/Users/yanghui/Desktop/志城集团AI智能体矩阵·全员需求调研表单.docx', buf);
  console.log('✅ 调研表单生成完毕');
});
