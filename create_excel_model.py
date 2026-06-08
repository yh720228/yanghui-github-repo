import openpyxl
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
from openpyxl.utils import get_column_letter

def create_model(file_path):
    wb = openpyxl.Workbook()
    
    # Define Styles
    blue_font = Font(color="0000FF")
    black_font = Font(color="000000")
    bold_font = Font(bold=True)
    header_fill = PatternFill(start_color="D9D9D9", end_color="D9D9D9", fill_type="solid")
    key_result_fill = PatternFill(start_color="DCE6F1", end_color="DCE6F1", fill_type="solid")
    input_fill = PatternFill(start_color="FFFF00", end_color="FFFF00", fill_type="solid")
    
    border = Border(left=Side(style='thin'), right=Side(style='thin'), top=Side(style='thin'), bottom=Side(style='thin'))

    # Helper function to apply styles to a range
    def apply_style(ws, row, col_start, col_end, font=None, fill=None, alignment=None, border_style=None, number_format=None):
        for col in range(col_start, col_end + 1):
            cell = ws.cell(row=row, column=col)
            if font: cell.font = font
            if fill: cell.fill = fill
            if alignment: cell.alignment = alignment
            if border_style: cell.border = border_style
            if number_format: cell.number_format = number_format

    # --- Sheet 1: Assumptions ---
    ws1 = wb.active
    ws1.title = "Assumptions"
    ws1.freeze_panes = "A2"
    
    # Headers
    headers = ["参数/项目", "数值", "单位/备注"]
    for i, h in enumerate(headers, 1):
        cell = ws1.cell(row=1, column=i, value=h)
        cell.font = bold_font
        cell.fill = header_fill
    
    # Section A: 物业基础参数
    ws1.cell(row=2, column=1, value="区块A：物业基础参数").font = bold_font
    data_a = [
        ("总房间数", 30, "间"), # row 3
        ("每间平均入住人数", 2, "人/间"), # row 4
        ("最大接待容量", "=B3*B4", "人"), # row 5
        ("每日客单价", 300, "元/人/天"), # row 6
        ("平均入住天数", 20, "天/次") # row 7
    ]
    for i, (name, val, note) in enumerate(data_a, 3):
        ws1.cell(row=i, column=1, value=name)
        cell_val = ws1.cell(row=i, column=2, value=val)
        if isinstance(val, (int, float)):
            cell_val.font = blue_font
            if name == "每日客单价":
                cell_val.fill = input_fill
        ws1.cell(row=i, column=3, value=note)
    
    # Section B: 收费结构
    ws1.cell(row=9, column=1, value="区块B：收费结构").font = bold_font
    data_b = [
        ("基础包（食宿+工位）", 300, "元/人/天"), # row 10
        ("增值服务（AI算力/培训等）", 50, "元/人/天（可选，第2年起）") # row 11
    ]
    for i, (name, val, note) in enumerate(data_b, 10):
        ws1.cell(row=i, column=1, value=name)
        cell_val = ws1.cell(row=i, column=2, value=val)
        cell_val.font = blue_font
        if name == "基础包（食宿+工位）":
            cell_val.fill = input_fill
        ws1.cell(row=i, column=3, value=note)

    # Section C: 入住率假设
    ws1.cell(row=13, column=1, value="区块C：入住率假设").font = bold_font
    data_c = [
        ("第1年（爬坡期）", 0.4, "40%"), # row 14
        ("第2年", 0.65, "65%"), # row 15
        ("第3年", 0.8, "80%"), # row 16
        ("第4年", 0.85, "85%"), # row 17
        ("第5年", 0.88, "88%") # row 18
    ]
    for i, (name, val, note) in enumerate(data_c, 14):
        ws1.cell(row=i, column=1, value=name)
        cell_val = ws1.cell(row=i, column=2, value=val)
        cell_val.font = blue_font
        cell_val.fill = input_fill
        cell_val.number_format = "0%"
        ws1.cell(row=i, column=3, value=note)

    # Section D: 人力成本
    ws1.cell(row=20, column=1, value="区块D：人力成本（月薪，元）").font = bold_font
    ws1.cell(row=21, column=1, value="岗位").font = bold_font
    ws1.cell(row=21, column=2, value="人数").font = bold_font
    ws1.cell(row=21, column=3, value="月薪").font = bold_font
    data_d = [
        ("店长/主理人", 1, 8000),
        ("技术管家", 1, 6000),
        ("厨师+助厨", 2, 4500),
        ("保洁/安保", 2, 3000)
    ]
    for i, (name, count, salary) in enumerate(data_d, 22):
        ws1.cell(row=i, column=1, value=name)
        ws1.cell(row=i, column=2, value=count).font = blue_font
        ws1.cell(row=i, column=3, value=salary).font = blue_font
    ws1.cell(row=26, column=1, value="合计人员").font = bold_font
    ws1.cell(row=26, column=2, value="=SUM(B22:B25)").font = bold_font
    ws1.cell(row=26, column=3, value="=SUMPRODUCT(B22:B25, C22:C25)").font = bold_font

    # Section E: 前期一次性投入
    ws1.cell(row=28, column=1, value="区块E：前期一次性投入（元）").font = bold_font
    data_e = [
        ("装修改造（30间房+公区+太空舱）", 900000),
        ("网络基础设施（千兆专线+设备）", 80000),
        ("家具设备（升降桌/工学椅/会议室）", 150000),
        ("户外太空舱（2个，预制件）", 100000),
        ("AED及医疗设备", 20000),
        ("品牌运营启动费（营销/BD）", 80000),
        ("开办及法务费", 20000),
        ("备用流动资金（3个月运营）", 180000)
    ]
    for i, (name, val) in enumerate(data_e, 29):
        ws1.cell(row=i, column=1, value=name)
        ws1.cell(row=i, column=2, value=val).font = blue_font
    ws1.cell(row=37, column=1, value="合计").font = bold_font
    ws1.cell(row=37, column=2, value="=SUM(B29:B36)").font = bold_font
    apply_style(ws1, 37, 1, 3, font=bold_font, fill=key_result_fill)

    # Section F: 固定运营成本
    ws1.cell(row=39, column=1, value="区块F：固定运营成本（月，元）").font = bold_font
    data_f = [
        ("人力成本合计（含社保1.3倍）", "=Assumptions!C26*1.3"), # Row 40
        ("水电费", 8000), # Row 41
        ("网络费", 3000), # Row 42
        ("食材采购（估算）", 30000), # Row 43
        ("品牌推广（月均）", 5000), # Row 44
        ("维护修缮", 3000), # Row 45
        ("管理平台/软件费", 1000) # Row 46
    ]
    for i, (name, val) in enumerate(data_f, 40):
        ws1.cell(row=i, column=1, value=name)
        cell_val = ws1.cell(row=i, column=2, value=val)
        if isinstance(val, (int, float)):
            cell_val.font = blue_font
    ws1.cell(row=47, column=1, value="合计固定成本").font = bold_font
    ws1.cell(row=47, column=2, value="=SUM(B40:B46)").font = bold_font
    apply_style(ws1, 47, 1, 3, font=bold_font, fill=key_result_fill)

    # Section G: 资产使用费
    ws1.cell(row=49, column=1, value="区块G：资产使用费").font = bold_font
    ws1.cell(row=50, column=1, value="保底方案")
    ws1.cell(row=50, column=2, value="=B37*0.04/12")
    ws1.cell(row=51, column=1, value="营收分成方案")
    ws1.cell(row=51, column=2, value=0.15).number_format = "0%"
    ws1.cell(row=51, column=2).font = blue_font

    # Adjust column widths
    ws1.column_dimensions['A'].width = 40
    ws1.column_dimensions['B'].width = 20
    ws1.column_dimensions['C'].width = 30
    
    for r in range(1, 52):
        for c in range(1, 4):
            cell = ws1.cell(row=r, column=c)
            if r != 1:
                cell.border = border
            if c == 2 and not isinstance(cell.value, str) and cell.number_format == 'General':
                cell.number_format = '¥#,##0'

    # --- Sheet 2: P&L ---
    ws2 = wb.create_sheet("P&L Forecast")
    ws2.freeze_panes = "A2"
    
    headers_pnl = ["项目", "第1年", "第2年", "第3年", "第4年", "第5年"]
    for i, h in enumerate(headers_pnl, 1):
        cell = ws2.cell(row=1, column=i, value=h)
        cell.font = bold_font
        cell.fill = header_fill

    # Revenue
    ws2.cell(row=2, column=1, value="营收计算").font = bold_font
    ws2.cell(row=3, column=1, value="基础营收")
    ws2.cell(row=4, column=1, value="增值服务营收")
    ws2.cell(row=5, column=1, value="合计营收").font = bold_font

    for y in range(1, 6):
        col = y + 1
        occ_ref = f"Assumptions!B{13+y}"
        # Base Revenue = Rooms * Capacity_per_room * Occ_rate * Price * 365
        ws2.cell(row=3, column=col, value=f"=Assumptions!$B$3*Assumptions!$B$4*{occ_ref}*Assumptions!$B$10*365")
        # Value-added (Year 1 = 0, Year 2+ = Max_Cap * Occ * Price * 365 * 0.5)
        if y == 1:
            ws2.cell(row=4, column=col, value=0)
        else:
            ws2.cell(row=4, column=col, value=f"=Assumptions!$B$5*{occ_ref}*Assumptions!$B$11*365*0.5")
        ws2.cell(row=5, column=col, value=f"=SUM({get_column_letter(col)}3:{get_column_letter(col)}4)")
    
    apply_style(ws2, 5, 1, 6, font=bold_font, fill=key_result_fill)

    # Costs
    ws2.cell(row=7, column=1, value="成本计算").font = bold_font
    items_cost = [
        ("人力成本", "Assumptions!$B$40*12"),
        ("固定成本(水电/网络/维护等)", "(Assumptions!$B$41+Assumptions!$B$42+Assumptions!$B$44+Assumptions!$B$45+Assumptions!$B$46)*12"),
        ("食材成本", f"Assumptions!$B$5*Assumptions!B{{occ_row}}*365*50"), # 50/人/天
        ("资产使用费", "MAX(Assumptions!$B$50*12, {rev_cell}*Assumptions!$B$51)")
    ]
    
    row_idx = 8
    for name, formula_template in items_cost:
        ws2.cell(row=row_idx, column=1, value=name)
        for y in range(1, 6):
            col = y + 1
            occ_row = 13 + y
            rev_cell = f"{get_column_letter(col)}5"
            if name == "食材成本":
                formula = f"=Assumptions!$B$5*Assumptions!B{occ_row}*365*50"
            elif name == "资产使用费":
                if y == 1:
                    formula = 0
                else:
                    formula = f"=MAX(Assumptions!$B$50*12, {rev_cell}*Assumptions!$B$51)"
            else:
                formula = f"={formula_template}"
            ws2.cell(row=row_idx, column=col, value=formula)
        row_idx += 1
    
    ws2.cell(row=12, column=1, value="合计总成本").font = bold_font
    for y in range(1, 6):
        col = y + 1
        ws2.cell(row=12, column=col, value=f"=SUM({get_column_letter(col)}8:{get_column_letter(col)}11)")
    apply_style(ws2, 12, 1, 6, font=bold_font, fill=key_result_fill)

    # Profit
    ws2.cell(row=14, column=1, value="利润计算").font = bold_font
    ws2.cell(row=15, column=1, value="EBITDA").font = bold_font
    ws2.cell(row=16, column=1, value="EBITDA率(%)")
    ws2.cell(row=17, column=1, value="净利润 (不计折旧税)").font = bold_font

    for y in range(1, 6):
        col = y + 1
        rev_cell = f"{get_column_letter(col)}5"
        cost_cell = f"{get_column_letter(col)}12"
        ws2.cell(row=15, column=col, value=f"={rev_cell}-{cost_cell}")
        ws2.cell(row=16, column=col, value=f"={get_column_letter(col)}15/{rev_cell}").number_format = "0.0%"
        ws2.cell(row=17, column=col, value=f"={get_column_letter(col)}15")
    
    apply_style(ws2, 15, 1, 6, font=bold_font, fill=key_result_fill)
    apply_style(ws2, 17, 1, 6, font=bold_font, fill=key_result_fill)

    ws2.column_dimensions['A'].width = 35
    for c in range(2, 7):
        ws2.column_dimensions[get_column_letter(c)].width = 18
        for r in range(1, 18):
            cell = ws2.cell(row=r, column=c)
            if r != 16:
                cell.number_format = '¥#,##0'
            cell.border = border

    # --- Sheet 3: Break-Even ---
    ws3 = wb.create_sheet("Break-Even Analysis")
    ws3.freeze_panes = "A2"
    
    ws3.cell(row=1, column=1, value="项目").font = bold_font
    ws3.cell(row=1, column=1).fill = header_fill
    ws3.cell(row=1, column=2, value="数值").font = bold_font
    ws3.cell(row=1, column=2).fill = header_fill

    be_data = [
        ("1. 月固定成本", "=Assumptions!B47"),
        ("2. 每人天贡献毛利", "=Assumptions!B10 - 50 - 10"), # Price - Food - Variable
        ("3. 盈亏平衡入住率", "=B2 / (Assumptions!B5 * 30 * B3)"),
        ("4. 盈亏平衡月住客人数", "=Assumptions!B5 * 30 * B4")
    ]
    for i, (name, val) in enumerate(be_data, 2):
        ws3.cell(row=i, column=1, value=name)
        cell = ws3.cell(row=i, column=2, value=val)
        if "率" in name:
            cell.number_format = "0.0%"
        elif "人数" in name:
            cell.number_format = "#,##0"
        else:
            cell.number_format = "¥#,##0"
        ws3.cell(row=i, column=1).border = border
        ws3.cell(row=i, column=2).border = border

    # Sensitivity Table
    ws3.cell(row=8, column=1, value="不同入住率下的月净利润敏感度表").font = bold_font
    ws3.cell(row=9, column=1, value="入住率").font = bold_font
    ws3.cell(row=9, column=2, value="月净利润").font = bold_font
    
    for i, occ in enumerate(range(20, 110, 10), 10):
        ws3.cell(row=i, column=1, value=occ/100).number_format = "0%"
        # Monthly Revenue = MaxCap * Occ * Price * 30
        # Monthly Cost = Fixed + MaxCap * Occ * FoodCost(50) * 30
        ws3.cell(row=i, column=2, value=f"=(Assumptions!$B$5*{occ/100}*Assumptions!$B$10*30) - ($B$2 + Assumptions!$B$5*{occ/100}*50*30)").number_format = "¥#,##0"
        ws3.cell(row=i, column=1).border = border
        ws3.cell(row=i, column=2).border = border

    ws3.column_dimensions['A'].width = 30
    ws3.column_dimensions['B'].width = 20

    # --- Sheet 4: ROI Summary ---
    ws4 = wb.create_sheet("ROI Summary")
    ws4.freeze_panes = "A2"
    
    ws4.cell(row=1, column=1, value="指标").font = bold_font
    ws4.cell(row=1, column=1).fill = header_fill
    ws4.cell(row=1, column=2, value="数值").font = bold_font
    ws4.cell(row=1, column=2).fill = header_fill

    roi_items = [
        ("初始总投入", "=Assumptions!B37"),
        ("第1年净利润", "='P&L Forecast'!B17"),
        ("第2年净利润", "='P&L Forecast'!C17"),
        ("第3年净利润", "='P&L Forecast'!D17"),
        ("3年累计净利润", "=SUM('P&L Forecast'!B17:D17)"),
        ("5年累计净利润", "=SUM('P&L Forecast'!B17:F17)"),
        ("5年ROI", "=B7/B2")
    ]
    
    for i, (name, val) in enumerate(roi_items, 2):
        ws4.cell(row=i, column=1, value=name)
        cell = ws4.cell(row=i, column=2, value=val)
        if "ROI" in name:
            cell.number_format = "0.0%"
        else:
            cell.number_format = "¥#,##0"
        ws4.cell(row=i, column=1).border = border
        ws4.cell(row=i, column=2).border = border

    # Payback Period Calculation (Approximation)
    ws4.cell(row=9, column=1, value="累计回本年限")
    ws4.cell(row=9, column=2, value="=IF(B6>B2, IF(SUM('P&L Forecast'!B17:C17)>B2, 2+(B2-SUM('P&L Forecast'!B17:B17))/'P&L Forecast'!C17, 3+(B2-B6)/'P&L Forecast'!E17), \">5年\")")
    ws4.cell(row=9, column=1).border = border
    ws4.cell(row=9, column=2).border = border

    ws4.column_dimensions['A'].width = 30
    ws4.column_dimensions['B'].width = 20
    
    apply_style(ws4, 7, 1, 2, font=bold_font, fill=key_result_fill)
    apply_style(ws4, 8, 1, 2, font=bold_font, fill=key_result_fill)

    wb.save(file_path)

if __name__ == "__main__":
    path = "/Users/yanghui/.accio/accounts/7083156762/agents/DID-F456DA-2B0D4C/project/乡村硅谷_单点ROI预测表.xlsx"
    create_model(path)
    print(f"File created at: {path}")
