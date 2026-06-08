import csv
import os

base_path = '/Users/yanghui/Desktop/电费凭证汇总_2023-2026/'
input_file = os.path.join(base_path, 'extracted_data.csv')
output_file = os.path.join(base_path, '电费缴费汇总(含凭证).csv')

# List of PDF files
pdf_files = [f for f in os.listdir(base_path) if f.endswith('.pdf')]

results = []
with open(input_file, 'r', encoding='utf-8') as f:
    reader = csv.DictReader(f)
    fieldnames = reader.fieldnames + ['凭证文件']
    
    for row in reader:
        # Extract YYYY-MM from '交易时间'
        # Format: 2026-03-17 12:21:59
        time_str = row['交易时间']
        if time_str:
            year_month = time_str[:7].replace('-', '') # 202603
            filename = f"{year_month}.pdf"
            if filename in pdf_files:
                row['凭证文件'] = filename
            else:
                row['凭证文件'] = ''
        else:
            row['凭证文件'] = ''
        results.append(row)

with open(output_file, 'w', encoding='utf-8', newline='') as f:
    writer = csv.DictWriter(f, fieldnames=fieldnames)
    writer.writeheader()
    writer.writerows(results)

print(f"Successfully created {output_file} with {len(results)} records.")
