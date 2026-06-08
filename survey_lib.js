// ── 公共库：颜色、边框、基础组件 ──────────────────────────────
const {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell,
  Header, Footer, AlignmentType, BorderStyle, WidthType, ShadingType, VerticalAlign
} = require('docx');
const fs = require('fs');

const C = {
  navy:'1F3864', blue:'2E75B6', lightBl:'DAE3F3', gold:'C9A227', goldLt:'FFF2CC',
  teal:'1F6B75', orange:'C55A11', gray1:'F2F2F2', white:'FFFFFF', red:'C00000',
};
const bdr = (c='BBBBBB') => ({ style:BorderStyle.SINGLE, size:4, color:c });
const cb  = (c='BBBBBB') => ({ top:bdr(c),bottom:bdr(c),left:bdr(c),right:bdr(c) });
const nb  = () => ({ style:BorderStyle.NONE, size:0, color:'FFFFFF' });
const ncb = () => ({ top:nb(),bottom:nb(),left:nb(),right:nb() });

function blank() { return new Paragraph({ children:[new TextRun('')] }); }

function banner(text, color=C.navy) {
  return new Table({ columnWidths:[9360], margins:{top:0,bottom:0,left:0,right:0},
    rows:[new TableRow({ children:[new TableCell({
      borders:ncb(), shading:{fill:color,type:ShadingType.CLEAR},
      width:{size:9360,type:WidthType.DXA}, margins:{top:180,bottom:180,left:320,right:320},
      children:[new Paragraph({ children:[new TextRun({text, bold:true, color:C.white, size:28, font:'Arial'})] })]
    })]})] });
}

function subBanner(text, color=C.blue) {
  return new Table({ columnWidths:[9360], margins:{top:0,bottom:0,left:0,right:0},
    rows:[new TableRow({ children:[new TableCell({
      borders:ncb(), shading:{fill:color,type:ShadingType.CLEAR},
      width:{size:9360,type:WidthType.DXA}, margins:{top:100,bottom:100,left:300,right:300},
      children:[new Paragraph({ children:[new TextRun({text, bold:true, color:C.white, size:22, font:'Arial'})] })]
    })]})] });
}

function infoRow(label, val='') {
  return new TableRow({ children:[
    new TableCell({ borders:cb(), shading:{fill:C.gray1,type:ShadingType.CLEAR},
      width:{size:2600,type:WidthType.DXA}, margins:{top:80,bottom:80,left:160,right:100},
      children:[new Paragraph({children:[new TextRun({text:label, bold:true, size:22})]})] }),
    new TableCell({ borders:cb(),
      width:{size:6760,type:WidthType.DXA}, margins:{top:80,bottom:80,left:160,right:100},
      children:[new Paragraph({children:[new TextRun({text:val, size:22})]})] }),
  ]});
}
function infoTable(pairs) {
  return new Table({ columnWidths:[2600,6760], margins:{top:0,bottom:0,left:0,right:0},
    rows: pairs.map(([k,v])=>infoRow(k,v)) });
}

// 问答题
function qRow(no, question, lines=2, hint='') {
  const inner = [];
  if(hint) inner.push(new Paragraph({spacing:{before:0,after:40},children:[new TextRun({text:hint,color:'888888',italics:true,size:18})]}));
  inner.push(new Paragraph({spacing:{before:0,after:60},children:[new TextRun({text:question,bold:true,size:22})]}));
  for(let i=0;i<lines;i++) inner.push(new Paragraph({spacing:{before:0,after:0},children:[new TextRun({text:'',size:22})]}));
  return new Table({ columnWidths:[560,8800], margins:{top:60,bottom:60,left:80,right:80},
    rows:[new TableRow({ children:[
      new TableCell({ borders:cb(), shading:{fill:C.lightBl,type:ShadingType.CLEAR},
        width:{size:560,type:WidthType.DXA}, verticalAlign:VerticalAlign.CENTER,
        margins:{top:80,bottom:80,left:100,right:100},
        children:[new Paragraph({alignment:AlignmentType.CENTER, children:[new TextRun({text:`Q${no}`,bold:true,color:C.navy,size:22})]})] }),
      new TableCell({ borders:cb(), width:{size:8800,type:WidthType.DXA}, margins:{top:80,bottom:80,left:200,right:100},
        children: inner }),
    ]})]}); 
}

// 选择题
function choiceRow(no, question, choices, multi=true, hint='') {
  const tag = multi ? '（可多选）' : '（单选）';
  const inner = [];
  if(hint) inner.push(new Paragraph({spacing:{before:0,after:40},children:[new TextRun({text:hint,color:'888888',italics:true,size:18})]}));
  inner.push(new Paragraph({spacing:{before:0,after:80},children:[new TextRun({text:question+tag,bold:true,size:22})]}));
  choices.forEach(c => inner.push(new Paragraph({spacing:{before:30,after:0},children:[new TextRun({text:`☐  ${c}`,size:22})]})));
  inner.push(new Paragraph({spacing:{before:80,after:0},children:[new TextRun({text:'其他补充：____________________________________________',size:20,color:'666666'})]}));
  return new Table({ columnWidths:[560,8800], margins:{top:60,bottom:60,left:80,right:80},
    rows:[new TableRow({ children:[
      new TableCell({ borders:cb(), shading:{fill:C.lightBl,type:ShadingType.CLEAR},
        width:{size:560,type:WidthType.DXA}, verticalAlign:VerticalAlign.CENTER,
        margins:{top:80,bottom:80,left:100,right:100},
        children:[new Paragraph({alignment:AlignmentType.CENTER, children:[new TextRun({text:`Q${no}`,bold:true,color:C.navy,size:22})]})] }),
      new TableCell({ borders:cb(), width:{size:8800,type:WidthType.DXA}, margins:{top:80,bottom:80,left:200,right:100},
        children: inner }),
    ]})]}); 
}

// 量表题（1-5分横排）
function scaleRow(no, question, low='完全不符合', high='完全符合') {
  const scoreCell = (n) => new TableCell({
    borders:cb(), shading:{fill:C.gray1,type:ShadingType.CLEAR},
    width:{size:720,type:WidthType.DXA}, verticalAlign:VerticalAlign.CENTER, margins:{top:60,bottom:60,left:40,right:40},
    children:[new Paragraph({alignment:AlignmentType.CENTER,children:[new TextRun({text:`${n}\n☐`,size:22})]})]
  });
  return new Table({ columnWidths:[560,4600,720,720,720,720,720,600], margins:{top:60,bottom:60,left:80,right:80},
    rows:[new TableRow({ children:[
      new TableCell({ borders:cb(), shading:{fill:C.lightBl,type:ShadingType.CLEAR},
        width:{size:560,type:WidthType.DXA}, verticalAlign:VerticalAlign.CENTER, margins:{top:80,bottom:80,left:100,right:100},
        children:[new Paragraph({alignment:AlignmentType.CENTER,children:[new TextRun({text:`Q${no}`,bold:true,color:C.navy,size:22})]})] }),
      new TableCell({ borders:cb(), width:{size:4600,type:WidthType.DXA}, margins:{top:80,bottom:80,left:200,right:100},
        children:[
          new Paragraph({spacing:{before:0,after:40},children:[new TextRun({text:question,bold:true,size:22})]}),
          new Paragraph({children:[new TextRun({text:`${low} ← → ${high}`,size:18,color:'888888',italics:true})]})
        ]}),
      ...[1,2,3,4,5].map(n=>scoreCell(n)),
      new TableCell({ borders:cb(), width:{size:600,type:WidthType.DXA}, verticalAlign:VerticalAlign.CENTER, margins:{top:80,bottom:80,left:60,right:60},
        children:[new Paragraph({alignment:AlignmentType.CENTER,children:[new TextRun({text:'N/A\n☐',size:18,color:'888888'})]})] }),
    ]})]}); 
}

// 矩阵评分表
function matrixTable(label, items, accentColor=C.navy) {
  const hdrCell = (text, w, bg) => new TableCell({
    borders:cb(), shading:{fill:bg,type:ShadingType.CLEAR},
    width:{size:w,type:WidthType.DXA}, verticalAlign:VerticalAlign.CENTER, margins:{top:80,bottom:80,left:120,right:120},
    children:[new Paragraph({alignment:AlignmentType.CENTER,children:[new TextRun({text,bold:true,color:C.white,size:20})]})]
  });
  const dataCell = (text, w, bg=C.white) => new TableCell({
    borders:cb(), shading:{fill:bg,type:ShadingType.CLEAR},
    width:{size:w,type:WidthType.DXA}, verticalAlign:VerticalAlign.CENTER, margins:{top:60,bottom:60,left:120,right:120},
    children:[new Paragraph({children:[new TextRun({text,size:20})]})]
  });
  const sc = (w) => new TableCell({
    borders:cb(), shading:{fill:C.gray1,type:ShadingType.CLEAR}, width:{size:w,type:WidthType.DXA},
    margins:{top:60,bottom:60,left:60,right:60},
    children:[new Paragraph({alignment:AlignmentType.CENTER,children:[new TextRun({text:'',size:20})]})]
  });
  const rows = [new TableRow({children:[
    hdrCell('功能/需求项',3800,accentColor),
    hdrCell('重要性\n1-5分',1500,C.blue),
    hdrCell('紧迫性\n1-5分',1500,C.teal),
    hdrCell('当前耗时\n（时/月）',1500,C.orange),
    hdrCell('备注/说明',1060,accentColor),
  ]})];
  items.forEach((item,i)=>{ rows.push(new TableRow({children:[
    dataCell(item,3800,i%2===0?C.white:C.gray1),
    sc(1500),sc(1500),sc(1500),sc(1060)
  ]})); });
  return [
    new Paragraph({spacing:{before:120,after:60},children:[new TextRun({text:label,bold:true,size:22,color:accentColor})]}),
    new Table({columnWidths:[3800,1500,1500,1500,1060],margins:{top:0,bottom:0,left:0,right:0},rows})
  ];
}

// 文档生成包装器
async function makeDoc(outFile, docTitle, accentColor, children) {
  const doc = new Document({
    sections:[{
      properties:{ page:{ margin:{top:1080,right:1080,bottom:1080,left:1080} } },
      headers:{ default: new Header({ children:[new Paragraph({
        alignment:AlignmentType.RIGHT,
        border:{bottom:{style:BorderStyle.SINGLE,size:4,color:C.navy}},
        children:[new TextRun({text:`志城集团 · AI智能体矩阵项目 · ${docTitle}`, size:18, color:'666666'})]
      })]}) },
      footers:{ default: new Footer({ children:[new Paragraph({
        alignment:AlignmentType.CENTER,
        children:[new TextRun({text:'© 为爱科技（衢州）有限公司  本文档严格保密，仅供志城集团内部使用', size:16, color:'999999'})]
      })]}) },
      children:[
        // 文档标题块
        new Table({ columnWidths:[9360], margins:{top:0,bottom:0,left:0,right:0}, rows:[new TableRow({children:[
          new TableCell({ borders:ncb(), shading:{fill:accentColor,type:ShadingType.CLEAR},
            width:{size:9360,type:WidthType.DXA}, margins:{top:300,bottom:300,left:400,right:400},
            children:[
              new Paragraph({alignment:AlignmentType.CENTER,spacing:{before:60,after:60},children:[new TextRun({text:'浙江志城房地产集团有限公司',bold:true,color:C.white,size:28,font:'Arial'})]}),
              new Paragraph({alignment:AlignmentType.CENTER,spacing:{before:60,after:60},children:[new TextRun({text:'AI 智能体矩阵升级项目',bold:true,color:C.goldLt,size:36,font:'Arial'})]}),
              new Paragraph({alignment:AlignmentType.CENTER,spacing:{before:60,after:60},children:[new TextRun({text:docTitle,bold:true,color:C.white,size:48,font:'Arial'})]}),
            ]})
        ]})]}) ,
        blank(),
        // 填写说明
        new Table({ columnWidths:[9360], margins:{top:0,bottom:0,left:0,right:0}, rows:[new TableRow({children:[
          new TableCell({ borders:{top:bdr('FFCC00'),bottom:bdr('FFCC00'),left:bdr('FFCC00'),right:bdr('FFCC00')},
            shading:{fill:C.goldLt,type:ShadingType.CLEAR}, width:{size:9360,type:WidthType.DXA}, margins:{top:160,bottom:160,left:300,right:300},
            children:[
              new Paragraph({spacing:{before:0,after:80},children:[new TextRun({text:'📋 填写说明',bold:true,size:22,color:C.navy})]}),
              new Paragraph({spacing:{before:0,after:40},children:[new TextRun({text:'1. 本表用于设计专属AI智能体，信息越详细，智能体越精准，请认真填写每一题。',size:20})]}),
              new Paragraph({spacing:{before:0,after:40},children:[new TextRun({text:'2. 选择题在☐内打✓，可多选题可勾选多项；量表题选1-5之间的分值。',size:20})]}),
              new Paragraph({spacing:{before:0,after:40},children:[new TextRun({text:'3. 问答题不限字数，写得越具体越好；评分矩阵中1=最低，5=最高。',size:20})]}),
              new Paragraph({spacing:{before:0,after:0},children:[new TextRun({text:'4. 填写内容严格保密，仅供AI顾问（为爱科技）设计使用，不对外披露。',size:20})]}),
            ]})
        ]})]}) ,
        blank(),
        // 基本信息
        subBanner('基本信息', accentColor), blank(),
        infoTable([['填表人姓名',''],['部门',''],['职位',''],['联系方式（微信/手机）',''],['填表日期','']]),
        blank(),
        ...children
      ]
    }]
  });
  const buf = await Packer.toBuffer(doc);
  fs.writeFileSync(outFile, buf);
  console.log(`✅ ${outFile.split('/').pop()} 已生成`);
}

module.exports = { C, blank, banner, subBanner, infoTable, qRow, choiceRow, scaleRow, matrixTable, makeDoc };
