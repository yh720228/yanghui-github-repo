const { C, blank, banner, infoTable, qRow, choiceRow, scaleRow, matrixTable, makeDoc } = require('./survey_lib');
const OUT = '/Users/yanghui/Desktop/志城智能体矩阵/08_IT数字化基础调研.docx';

(async () => {
  const children = [
    new (require('docx').Table)({ columnWidths:[9360], margins:{top:0,bottom:0,left:0,right:0},
      rows:[new (require('docx').TableRow)({children:[new (require('docx').TableCell)({
        borders:{top:{style:'single',size:4,color:'2E75B6'},bottom:{style:'single',size:4,color:'2E75B6'},left:{style:'single',size:4,color:'2E75B6'},right:{style:'single',size:4,color:'2E75B6'}},
        shading:{fill:C.lightBl,type:'clear'}, width:{size:9360,type:'dxa'}, margins:{top:120,bottom:120,left:200,right:200},
        children:[new (require('docx').Paragraph)({children:[new (require('docx').TextRun)({text:'⚠️ 本部分由IT/信息化负责人或郑总本人填写。此部分是AI系统集成的关键技术依据，直接影响各智能体能否与现有系统打通，请务必认真填写。',size:20,italics:true,color:C.navy})]})]
      })]})]
    }),
    blank(),

    banner('A  系统现状清单', C.navy), blank(),
    infoTable([
      ['IT/信息化负责人',''],['IT团队规模',''],
      ['主要即时通讯工具','☐飞书  ☐钉钉  ☐企业微信  ☐微信（个人号）  ☐其他'],
      ['国内财务系统','用友T+（版本号：____________）'],
      ['用友T+是否支持API/数据接口','☐支持（有接口文档）  ☐不确定  ☐不支持'],
      ['蒙古财务系统','Dayansoft（版本：____________）'],
      ['Dayansoft导出格式','☐Excel  ☐CSV  ☐PDF  ☐其他______'],
      ['CRM/客户管理系统','☐有（名称：____________）  ☐无'],
      ['物业管理系统','☐有（名称：____________）  ☐无'],
      ['OA/审批系统','☐有（名称：____________）  ☐无，线下审批'],
      ['HR系统','☐有（名称：____________）  ☐无'],
      ['服务器/云资源','☐阿里云  ☐腾讯云  ☐华为云  ☐私有服务器  ☐无自有服务器'],
      ['公司文件存储方式','☐阿里云盘  ☐腾讯文档  ☐飞书云盘  ☐本地服务器  ☐个人电脑'],
      ['是否有统一的企业邮箱','☐有（域名：____________）  ☐无，用个人邮箱'],
    ]),
    blank(),

    banner('B  数字化现状评估', C.navy), blank(),

    choiceRow(1,'公司整体数字化水平自评：',
      ['初级——主要依赖Excel/微信/纸质，无专业系统',
       '中级——有几个独立软件系统，但各自孤立，数据无法互通',
       '中高级——有统一平台（如钉钉/飞书），部分流程已数字化',
       '高级——有统一中台，数据基本打通，流程自动化程度较高'], false),
    blank(),
    qRow(2,'请列举目前各系统之间"数据手工搬运"最严重的3个场景。（这将是AI优先打通的环节）',4,'例如：场景1：从财务部微信群接收供应商发票图片→打印→手录入用友T+，每月约8小时\n场景2：……\n场景3：……'),
    blank(),
    qRow(3,'用友T+目前已开通哪些功能模块？是否联系过用友官方了解数据接口/API的开放情况？',3),
    blank(),
    qRow(4,'各部门员工的电脑配置如何？是否支持安装新软件？公司是否有统一的设备管理策略？',2),
    blank(),

    banner('C  网络与安全', C.navy), blank(),

    choiceRow(5,'公司网络基础设施情况：',
      ['各办公室有独立宽带，无统一内网',
       '有企业内网（VPN连接各办公地点）',
       '使用公有云服务作为统一基础设施',
       '主要依赖4G/5G移动网络'], true),
    blank(),
    qRow(6,'公司对数据安全有哪些具体规定？哪些数据绝对不允许存储在第三方云服务上？',3,'例如：客户个人信息、财务数据、合同文件……'),
    blank(),
    choiceRow(7,'员工账号和权限管理目前如何进行？',
      ['统一IT管理，有完善的账号权限体系',
       '各软件各自管理，无统一权限控制',
       '基本无权限管理，共用账号'], false),
    blank(),

    banner('D  AI集成的顾虑与期望', C.navy), blank(),

    ...matrixTable('以下AI集成工作的挑战，请评分（重要性/紧迫性1-5分）：',
      ['现有系统API开放性不足（难以对接）',
       '数据安全与隐私保护',
       '员工培训与使用习惯改变',
       '系统稳定性和AI出错风险',
       '长期IT维护成本',
       '蒙古方系统（Dayansoft）对接难度',
       '多系统数据格式不统一'], C.navy),
    blank(),
    choiceRow(8,'您最希望AI体系优先打通哪些系统之间的数据流？',
      ['发票/报关单PDF → 用友T+（自动录入）',
       '用友T+导出数据 → Excel报表（自动生成）',
       'Dayansoft导出 → 国内财务系统（自动对账）',
       '各部门审批流 → 统一飞书/钉钉平台',
       '销售CRM数据 → 管理层日报（自动推送）',
       '物业管理数据 → 月度运营报告（自动生成）'], true),
    blank(),
    qRow(9,'如果要给每个部门的电脑安装Accio Work（AI智能体平台），您认为最大的障碍是什么？',3,'例如：电脑性能不足 / 员工不会用 / 网络限制 / 数据安全顾虑……'),
    blank(),
    qRow(10,'您对AI系统的运维有什么要求？是希望完全外包给为爱科技，还是希望内部有人能自主维护？',2),
    blank(),
    scaleRow(11,'您对公司目前信息化/数字化整体水平的满意度？','完全不满意','非常满意'),
    blank(),
    qRow(12,'IT/数字化方面还有哪些重要信息，前面未涵盖的？请详细描述。',4),
    blank(),
  ];
  await makeDoc(OUT, '第八部分：IT 与数字化基础调研', C.navy, children);
})();
