import openpyxl

wb = openpyxl.load_workbook("/Users/yanghui/Desktop/康投成果交付/营销服务合同_交付成果与市场价值估算（重置成本法）.xlsx")
ws = wb['重置成本法估值']
print(f"Row 8: {ws.cell(row=8, column=4).value}")
