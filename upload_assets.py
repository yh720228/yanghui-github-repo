import json
import subprocess

access_token = 'shpat_your_token_here_do_not_leak'
store_url = 'u8knnu-z0.myshopify.com'
api_version = '2026-01'

graphql_url = f"https://{store_url}/admin/api/{api_version}/graphql.json"

mutation = """
mutation fileCreate($files: [FileCreateInput!]!) {
  fileCreate(files: $files) {
    files {
      id
      fileStatus
      alt
      ... on MediaImage {
        image {
          url
        }
      }
    }
    userErrors {
      field
      message
    }
  }
}
"""

variables = {
    "files": [
        {
            "originalSource": "https://sc02.alicdn.com/kf/A1ba2d464ab6a44e2b134a289570bc327Q.png",
            "alt": "Hero Banner",
            "contentType": "IMAGE"
        },
        {
            "originalSource": "https://sc02.alicdn.com/kf/A1233916f35174fe590df647e8d8a37ff0.png",
            "alt": "Logo",
            "contentType": "IMAGE"
        }
    ]
}

payload = {
    "query": mutation,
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
