import openpyxl
from openpyxl.styles import Font, PatternFill

file_path = "/Users/yanghui/Desktop/康投成果交付/营销服务合同_交付成果与市场价值估算（重置成本法）.xlsx"
wb = openpyxl.load_workbook(file_path)

# --- Update Sheet 1 ---
ws1 = wb['交付成果清单']

# Replace the Bilibili placeholders with physical drive references and Douyin search links
# Rows 15 to 19 have the 1818 episodes
ws1.cell(row=15, column=5).value = "【本地存证】交付硬盘：/视频素材/1818黄金眼/第1集_一次前所未有的AI下乡尝试.mp4"
ws1.cell(row=16, column=5).value = "【本地存证】交付硬盘：/视频素材/1818黄金眼/第2集_一次前所未有的AI下乡尝试.mp4"
ws1.cell(row=17, column=5).value = "【本地存证】交付硬盘：/视频素材/1818黄金眼/第3集_山村米兰学AI.mp4"
ws1.cell(row=18, column=5).value = "【本地存证】交付硬盘：/视频素材/1818黄金眼/第4集_山村里的日常.mp4"
ws1.cell(row=19, column=5).value = "【网络留痕参考】抖音搜索记录：https://www.douyin.com/search/%E4%B9%A1%E6%9D%91%E7%A1%85%E8%B0%B7"

# Also make sure they are not formatted as broken hyperlinks (if they were).
for r in range(15, 20):
    ws1.cell(row=r, column=5).hyperlink = None
    ws1.cell(row=r, column=5).font = Font(color="000000", underline="none")

# Add hyperlink to row 19 Douyin search
ws1.cell(row=19, column=5).hyperlink = "https://www.douyin.com/search/%E4%B9%A1%E6%9D%91%E7%A1%85%E8%B0%B7"
ws1.cell(row=19, column=5).font = Font(color="0563C1", underline="single")

# --- Update Sheet 2 ---
ws2 = wb['重置成本法估值']

# Update Row 7 column 4
new_text_row7 = """参考：衢州传媒集团本地宣传采购案例
【本地对标1】：中共开化县委宣传部2025年《衢州日报》宣传合作项目
· 中标金额：50万元
· 链接: https://m.sohu.com/a/914421702_122434053

【本地对标2】：衢州市中医医院关于《衢州日报》宣传合作项目
· 中标金额：20万元
· 链接: https://www.qzszyy.com/home/info/15344?type=003"""

ws2.cell(row=7, column=4).value = new_text_row7

wb.save(file_path)
print("Excel file updated successfully.")
