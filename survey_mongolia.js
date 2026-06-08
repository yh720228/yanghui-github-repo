const { C, blank, banner, infoTable, qRow, choiceRow, scaleRow, matrixTable, makeDoc } = require('./survey_lib');
const OUT = '/Users/yanghui/Desktop/志城智能体矩阵/07_蒙古国业务专项调研.docx';

(async () => {
  const children = [
    // 说明框
    new (require('docx').Table)({ columnWidths:[9360], margins:{top:0,bottom:0,left:0,right:0},
      rows:[new (require('docx').TableRow)({children:[new (require('docx').TableCell)({
        borders:{top:{style:'single',size:4,color:'C9A227'},bottom:{style:'single',size:4,color:'C9A227'},left:{style:'single',size:4,color:'C9A227'},right:{style:'single',size:4,color:'C9A227'}},
        shading:{fill:C.goldLt,type:'clear'}, width:{size:9360,type:'dxa'}, margins:{top:120,bottom:120,left:200,right:200},
        children:[new (require('docx').Paragraph)({children:[new (require('docx').TextRun)({text:'⚠️ 本部分由蒙古业务直接负责人填写（可为郑总本人、财务负责人或蒙古项目经理）。本部分信息将直接用于设计"志城蒙古专员"AI智能体，至关重要，请务必详细填写。',size:20,italics:true,color:C.orange})]})]
      })]})]
    }),
    blank(),

    banner('A  蒙古国业务基本情况', C.orange), blank(),
    infoTable([
      ['蒙古业务负责人',''],['蒙古项目所在地','扎门乌德（请确认或补充）'],
      ['合作方名称','BURD CONSTRUCTION GER AREA REDEVELOPMENT LLC（请确认）'],
      ['项目启动时间',''],['预计完工/交付时间',''],
      ['当前项目阶段','☐前期规划  ☐施工中  ☐竣工验收  ☐运营中'],
      ['主要货物品类（前5类）',''],['年均货物出口金额（约）',''],
      ['主要口岸','二连浩特公路口岸（请确认）'],
      ['报关代理公司','内蒙古速达通国际货物运输代理有限公司（请确认）'],
    ]),
    blank(),

    banner('B  资金结算与汇率', C.orange), blank(),

    qRow(1,'蒙古业务的资金结算路径是怎样的？（人民币→蒙古图格里克的完整路径）',4,'例如：国内银行→香港中转→蒙古账户；或：现金换汇带过去；或：蒙方预付货款……请尽量详细描述每个环节'),
    blank(),
    qRow(2,'汇率换算目前使用什么标准？参考哪个汇率？换算时间节点是什么？（合同签订时？发货时？收款时？）',3),
    blank(),
    choiceRow(3,'中蒙账务对账的频率和方式是什么？',
      ['实时对账（每笔交易后立即核对）','按月对账',
       '按季度对账','按项目节点对账',
       '基本不对账，凭感觉','其他'], false),
    blank(),
    qRow(4,'历史上出现过账务不符的情况吗？最常见的差异类型是什么？金额大概在什么范围？',3),
    blank(),

    banner('C  数据格式与系统', C.orange), blank(),

    qRow(5,'Dayansoft（蒙古财务软件）目前可以导出哪些格式的文件？请描述导出文件的字段结构。',4,'例如：导出Excel，包含字段：日期（格式：YYYY-MM-DD）/ 商品名称（蒙文+数字编码）/ 数量 / 单价（MNT）/ 总价（MNT）/ 税率 / 税额 / 供应商名称（蒙文）'),
    blank(),
    choiceRow(6,'蒙方发来的财务数据，通常通过什么方式传递？',
      ['Dayansoft系统直接导出文件，通过邮件发送',
       '截图发微信/WhatsApp','Excel手工填写后发送',
       '纸质单据扫描/拍照','口头电话沟通，人工录入',
       '其他'], true),
    blank(),
    qRow(7,'中国出口报关单与蒙古方收货记录，在哪些字段上经常出现不一致？',3,'例如：商品名称描述不同（中文vs蒙文）/ 数量差异（运输损耗）/ 金额差异（汇率时间差）'),
    blank(),
    qRow(8,'蒙古方的财务数据中，蒙古文字段有哪些？这些字段是否必须识别？还是只需处理数字字段即可满足需求？',3),
    blank(),

    banner('D  物流与报关', C.orange), blank(),

    qRow(9,'从国内发货到蒙古方收货，物流全程大概需要多少天？目前如何跟踪货物在途状态？',3),
    blank(),
    choiceRow(10,'报关单目前如何获取和管理？',
      ['报关代理发送PDF，手工整理','从海关系统自行下载',
       '纸质件，扫描存档','报关行系统直接对接（数据共享）'], true),
    blank(),
    qRow(11,'蒙古方是否会提供对应的进口报关单？两边报关单数据目前如何核对？',2),
    blank(),

    banner('E  AI智能体需求', C.orange), blank(),

    ...matrixTable('以下蒙古业务工作，请评分（重要性/紧迫性1-5分，月均耗时填小时数）：',
      ['中蒙账务对账与差异分析','汇率换算与换汇操作',
       'Dayansoft数据整理与转换','报关单与发票的数据比对',
       '物流状态跟踪与异常提醒','蒙方往来邮件/文件翻译',
       '蒙古国政策/法规变动跟踪','付款节点管理与提醒',
       '蒙方合同关键条款提取与提醒'], C.orange),
    blank(),
    choiceRow(12,'您最希望AI蒙古专员优先解决哪些问题？',
      ['自动将Dayansoft数据与国内报关单进行比对，标注差异',
       '实时汇率换算（MNT↔CNY）并记录换算历史',
       '蒙古文文件/邮件自动翻译（西里尔文→中文）',
       '蒙古国房地产/进出口政策变动自动监控与提醒',
       '自动生成中蒙对账报告（月度/季度）',
       '货物在途状态自动跟踪，延误自动预警',
       '蒙方付款节点管理，逾期自动催款提醒'], true),
    blank(),
    qRow(13,'如果AI能帮助翻译蒙古文件，您最需要翻译的文件类型有哪些？对翻译准确率要求如何？',2,'例如：合同、发票、政府文件、邮件往来……'),
    blank(),
    qRow(14,'蒙古业务未来1-2年的扩张计划是什么？AI需要提前为哪些场景做好准备？',3),
    blank(),
    scaleRow(15,'您对蒙古业务当前信息化管理水平的满意度如何？','完全不满意','非常满意'),
    blank(),
    qRow(16,'蒙古业务专项还有哪些重要信息，前面问题未涵盖的？',4),
    blank(),
  ];
  await makeDoc(OUT, '第七部分：蒙古国业务专项调研', C.orange, children);
})();
