import csv
import json
import subprocess

access_token = 'shpat_your_token_here_do_not_leak'
store_url = 'u8knnu-z0.myshopify.com'
api_version = '2026-01'

csv_path = 'project/shopify_products.csv'

products_created = []

with open(csv_path, mode='r', encoding='utf-8') as f:
    reader = csv.DictReader(f)
    for row in reader:
        product_data = {
            "product": {
                "title": row['Title'],
                "body_html": row['Body (HTML)'],
                "vendor": row['Vendor'],
                "product_type": row['Type'],
                "status": "active",
                "images": [{"src": row['Image Src']}],
                "variants": [{
                    "price": row['Variant Price'],
                    "compare_at_price": row['Variant Compare At Price']
                }]
            }
        }
        
        url = f"https://{store_url}/admin/api/{api_version}/products.json"
        
        curl_cmd = [
            'curl', '-X', 'POST', url,
            '-H', f'X-Shopify-Access-Token: {access_token}',
            '-H', 'Content-Type: application/json',
            '-d', json.dumps(product_data)
        ]
        
        result = subprocess.run(curl_cmd, capture_output=True, text=True)
        if result.returncode == 0:
            try:
                resp_json = json.loads(result.stdout)
                if 'product' in resp_json:
                    products_created.append(resp_json['product']['title'])
                else:
                    print(f"Error creating product {row['Title']}: {result.stdout}")
            except Exception as e:
                print(f"Exception parsing response for {row['Title']}: {e}")
        else:
            print(f"Curl failed for {row['Title']}: {result.stderr}")

print("CREATED_PRODUCTS_START")
for p in products_created:
    print(p)
print("CREATED_PRODUCTS_END")
