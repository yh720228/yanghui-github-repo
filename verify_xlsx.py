import openpyxl

wb = openpyxl.load_workbook("/Users/yanghui/Desktop/康投成果交付/营销服务合同_交付成果与市场价值估算（重置成本法）.xlsx")

print("--- Sheet 1: 1818 Updates ---")
ws1 = wb['交付成果清单']
for r in range(15, 20):
    print(f"Row {r}: {ws1.cell(row=r, column=5).value}")

print("\n--- Sheet 2: 衢州日报 Updates ---")
ws2 = wb['重置成本法估值']
print(ws2.cell(row=7, column=4).value)

