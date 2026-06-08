import json

# Mapping between Shopify Products and Alibaba Suppliers
with open('project/sourcing_results.json', 'r') as f:
    sourcing_data = json.load(f)

def get_supplier_for_product(product_title):
    for category in sourcing_data:
        if category['hugo_title'] in product_title:
            # Return the top-rated supplier
            return category['suppliers'][0]
    return None

def process_order(order_id, product_list):
    print(f"Processing Order #{order_id}...")
    for item in product_list:
        supplier = get_supplier_for_product(item['title'])
        if supplier:
            print(f" - Routing '{item['title']}' to: {supplier['supplier_name']}")
            print(f" - Supplier URL: {supplier['product_url']}")
            # In a real scenario, this calls the Alibaba/CJ API to place the order
        else:
            print(f" - ERROR: No supplier found for '{item['title']}'")

if __name__ == "__main__":
    # Mock Shopify Order
    mock_order = {
        "id": "1001",
        "items": [{"title": "The Serenity Koala | Sensory Sleep Aid"}]
    }
    process_order(mock_order['id'], mock_order['items'])
