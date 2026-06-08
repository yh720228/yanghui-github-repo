import json
import os
import re

metadata_dir = 'invoices/taobao/metadata'
p1_file = 'invoices/taobao/p1/data.json'

all_data = []

# Helper to normalize keys
def normalize(item):
    new_item = {}
    # Date
    date = item.get('date', '')
    new_item['date'] = date.replace('.', '-')
    # Amount
    amount_str = str(item.get('amount', '0'))
    amount_str = re.sub(r'[^\d.]', '', amount_str)
    try:
        new_item['amount'] = float(amount_str)
    except:
        new_item['amount'] = 0.0
    # Item
    new_item['item'] = item.get('item', item.get('itemName', item.get('itemDescription', '')))
    return new_item

# Read P1
if os.path.exists(p1_file):
    with open(p1_file, 'r') as f:
        data = json.load(f)
        all_data.extend([normalize(i) for i in data])

# Read others
for filename in os.listdir(metadata_dir):
    if filename.endswith('.json'):
        with open(os.path.join(metadata_dir, filename), 'r') as f:
            try:
                data = json.load(f)
                if isinstance(data, list):
                    all_data.extend([normalize(i) for i in data])
                elif isinstance(data, dict) and data:
                    # Single dict case or empty
                    pass
            except:
                pass

with open('all_invoices.json', 'w') as f:
    json.dump(all_data, f, ensure_ascii=False, indent=2)

print(f"Merged {len(all_data)} records.")
