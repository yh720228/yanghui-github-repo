import openpyxl

wb = openpyxl.load_workbook("/Users/yanghui/Desktop/康投成果交付/营销服务合同_交付成果与市场价值估算（重置成本法）.xlsx")
for sheet in wb.sheetnames:
    ws = wb[sheet]
    print(f"--- Sheet: {sheet} ---")
    for row in ws.iter_rows(values_only=True, min_row=1, max_row=10):
        print(row)
