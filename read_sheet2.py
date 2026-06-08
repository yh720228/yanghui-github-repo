import openpyxl

wb = openpyxl.load_workbook("/Users/yanghui/Desktop/康投成果交付/营销服务合同_交付成果与市场价值估算（重置成本法）.xlsx")
ws = wb['重置成本法估值']
for idx, row in enumerate(ws.iter_rows(values_only=True), 1):
    if row[1] and "衢州市/区级媒体矩阵" in str(row[1]):
        print(f"Row {idx}: {row[3]}")
