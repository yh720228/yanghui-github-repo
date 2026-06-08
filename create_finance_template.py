from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment
from openpyxl.utils import get_column_letter

wb = Workbook()
# Transactions Sheet
ws = wb.active
ws.title = "流水记账 (Transactions)"

headers = ["交易日期", "凭证编号", "业务大类", "详细摘要", "币种", "外币金额 (Input)", "实时汇率 (Input)", "人民币金额 (Formula)", "归口 Agent", "处理状态"]
ws.append(headers)

header_fill = PatternFill(start_color="1F4E78", end_color="1F4E78", fill_type="solid")
header_font = Font(color="FFFFFF", bold=True)
for col in range(1, len(headers) + 1):
    cell = ws.cell(row=1, column=col)
    cell.fill = header_fill
    cell.font = header_font
    cell.alignment = Alignment(horizontal="center")

blue_font = Font(color="0000FF")
black_font = Font(color="000000")

data = [
    ["2026-04-26", "JFM-001", "销售收入", "美国 A 客户：白橡木百叶窗余款", "USD", 50000, 7.24, "=F2*G2", "全球结算 Agent", "✅ 已平账"],
    ["2026-04-26", "JFM-002", "原材料", "牡丹江林场：优质椴木板材采购", "CNY", 125000, 1.00, "=F3*G3", "智造成本 Agent", "⏳ 待对账"],
    ["2026-04-26", "JFM-003", "薪酬支出", "4 月份生产车间计件工资核算", "CNY", 480000, 1.00, "=F4*G4", "内控薪酬 Agent", "⚙️ 处理中"],
]

for r_idx, row in enumerate(data, start=2):
    for c_idx, value in enumerate(row, start=1):
        cell = ws.cell(row=r_idx, column=c_idx, value=value)
        if c_idx in [6, 7]: cell.font = blue_font
        elif c_idx == 8: cell.font = black_font
        if c_idx in [6, 8]: cell.number_format = '#,##0.00'

for col in range(1, len(headers) + 1):
    ws.column_dimensions[get_column_letter(col)].width = 20

ws_settings = wb.create_sheet("参数设置 (Settings)")
ws_settings.append(["币种", "参考汇率", "更新时间"])
ws_settings.append(["USD", 7.24, "2026-04-26"])
ws_settings.append(["EUR", 7.75, "2026-04-26"])

wb.save("/Users/yanghui/Desktop/锦丰木业_AI财务自动化记账模版_V1.0.xlsx")
