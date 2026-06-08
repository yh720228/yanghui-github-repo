import json
import csv
import datetime

def generate_daily_report():
    # Simulated Data (In a real scenario, this pulls from Shopify Admin API)
    report = {
        "date": str(datetime.date.today()),
        "store_name": "Hugo Global Auto",
        "traffic": {
            "sessions": 1240,
            "unique_visitors": 980,
            "top_source": "TikTok (Organic)"
        },
        "sales": {
            "orders": 42,
            "conversion_rate": "3.4%",
            "gross_sales": "$2,310.00",
            "net_profit": "$985.50"
        },
        "inventory_alerts": [
            {"product": "The Serenity Koala", "status": "Low Stock", "remaining": 12},
            {"product": "Bamboo Essence Wipes", "status": "In Stock", "remaining": 450}
        ],
        "fulfillment": {
            "pending": 5,
            "shipped_today": 37,
            "avg_tracking_sync_time": "1.2 hours"
        }
    }
    
    with open('project/daily_report.json', 'w') as f:
        json.dump(report, f, indent=4)
    print("Daily Report Generated.")

if __name__ == "__main__":
    generate_daily_report()
