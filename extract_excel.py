import openpyxl
import json
from datetime import datetime, timedelta

file_path = '/Users/yanghui/Library/Containers/com.kingsoft.wpsoffice.mac/Data/Library/Application Support/Kingsoft/WPS Cloud Files/userdata/qing/filecache/232695409/AI/OPC/乡村硅谷OPC目录.xlsx'

def format_value(v):
    if isinstance(v, datetime):
        return v.strftime('%Y-%m-%d')
    if isinstance(v, (int, float)) and 40000 < v < 50000:
        # Likely an Excel date
        date = datetime(1899, 12, 30) + timedelta(days=v)
        return date.strftime('%Y-%m-%d')
    return v

try:
    wb = openpyxl.load_workbook(file_path, data_only=True)
    sheet = wb.active
    
    rows = list(sheet.rows)
    if not rows:
        print("Empty sheet")
    else:
        # Extract headers from the first two rows as they seem to have merged or multi-row headers
        # Based on the read output, line 4 and 5 were headers.
        header_row1 = [cell.value for cell in rows[0]]
        header_row2 = [cell.value for cell in rows[1]]
        
        # Combine or pick headers
        headers = []
        for h1, h2 in zip(header_row1, header_row2):
            h = (str(h1) if h1 else "") + ((" " + str(h2)) if h2 else "")
            headers.append(h.strip())
        
        data = []
        for row in rows[2:]: # Start from 3rd row
            row_data = {}
            row_values = [format_value(cell.value) for cell in row]
            # Check if the row is mostly empty
            if not any(row_values):
                continue
            for i, val in enumerate(row_values):
                if i < len(headers):
                    row_data[headers[i]] = val
                else:
                    row_data[f"Extra_{i}"] = val
            data.append(row_data)
        
        # Output JSON
        print("---JSON_START---")
        print(json.dumps(data, ensure_ascii=False, indent=2))
        print("---JSON_END---")
        
        # Output Markdown Table
        if data:
            cols = headers
            md = "| " + " | ".join(cols) + " |\n"
            md += "| " + " | ".join(["---"] * len(cols)) + " |\n"
            for row in data:
                line = "| " + " | ".join([str(row.get(c, "")).replace("\n", " ").strip() for c in cols]) + " |"
                md += line + "\n"
            print("\n---MARKDOWN_START---")
            print(md)
            print("---MARKDOWN_END---")

except Exception as e:
    print(f"Error: {e}")
