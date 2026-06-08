import json
import subprocess

access_token = 'shpat_your_token_here_do_not_leak'
store_url = 'u8knnu-z0.myshopify.com'
api_version = '2026-01'

graphql_url = f"https://{store_url}/admin/api/{api_version}/graphql.json"

query = """
query getFiles($ids: [ID!]!) {
  nodes(ids: $ids) {
    ... on MediaImage {
      id
      image {
        url
      }
    }
  }
}
"""

variables = {
    "ids": ["gid://shopify/MediaImage/44003522216232", "gid://shopify/MediaImage/44003522249000"]
}

payload = {
    "query": query,
    "variables": variables
}

curl_cmd = [
    'curl', '-X', 'POST', graphql_url,
    '-H', f'X-Shopify-Access-Token: {access_token}',
    '-H', 'Content-Type: application/json',
    '-d', json.dumps(payload)
]

result = subprocess.run(curl_cmd, capture_output=True, text=True)
print(result.stdout)
