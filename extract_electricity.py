import csv
import os

files = ['/tmp/2024_2.csv', '/tmp/2025.csv', '/tmp/2026.csv']
output_file = '/Users/yanghui/Desktop/电费凭证汇总_2023-2026/extracted_data.csv'
keyword = '国网汇通金财'

results = []
header = None

for f in files:
    with open(f, 'r', encoding='utf-8') as file:
        lines = file.readlines()
    
    header_idx = -1
    for i, line in enumerate(lines):
        if '交易时间' in line:
            header_idx = i
            break
    
    if header_idx != -1:
        # Clean up lines: some might have trailing commas or metadata
        data_lines = lines[header_idx:]
        # Filter for the end of the CSV data which usually ends with metadata or empty lines
        clean_lines = []
        for line in data_lines:
            if '----------------' in line and len(clean_lines) > 0:
                break
            clean_lines.append(line)
            
        reader = csv.DictReader(clean_lines)
        if not header:
            header = reader.fieldnames
        
        for row in reader:
            # Match keyword in any field
            if any(keyword in str(val) for val in row.values()):
                results.append(row)

# Sort by time
# Assuming '交易时间' is the first column or present
try:
    results.sort(key=lambda x: x.get('交易时间', ''), reverse=True)
except:
    pass

if results:
    with open(output_file, 'w', encoding='utf-8', newline='') as f:
        writer = csv.DictWriter(f, fieldnames=header)
        writer.writeheader()
        writer.writerows(results)
    print(f"Extracted {len(results)} records.")
else:
    print("No records found.")
