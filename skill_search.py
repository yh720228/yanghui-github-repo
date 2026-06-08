import os
import sys
import json
import subprocess

ACCOUNT_ID = "7083156762"
AGENT_ID = "DID-F456DA-2B0D4C"
CACHE_PATH = f"/Users/yanghui/.accio/accounts/{ACCOUNT_ID}/skills/remote_skills_cache.json"

def search_internal(query):
    print(f"--- Searching Internal Catalog for '{query}' ---")
    if not os.path.exists(CACHE_PATH):
        print("Internal cache not found.")
        return
    
    with open(CACHE_PATH, 'r') as f:
        data = json.load(f)
    
    query_terms = query.lower().split()
    results = []
    for skill in data.get('skills', []):
        text = (skill.get('name', '') + ' ' + skill.get('description', '')).lower()
        if any(q in text for q in query_terms):
            results.append(skill)
    
    if not results:
        print("No matches in internal catalog.")
    for r in results[:5]:
        print(f"  {r['name']}: {r.get('description', 'No description')[:100]}...")

def search_external(query):
    print(f"\n--- Searching External Platforms (skills.sh & ClawHub) for '{query}' ---")
    # Search skills.sh
    try:
        res = subprocess.run(["npx", "skills", "find", query], capture_output=True, text=True)
        print(res.stdout)
    except Exception as e:
        print(f"Error searching skills.sh: {e}")

    # Search ClawHub
    try:
        res = subprocess.run(["clawhub", "search", query], capture_output=True, text=True)
        print(res.stdout)
    except Exception as e:
        print(f"Error searching ClawHub: {e}")

if __name__ == "__main__":
    if len(sys.argv) < 2:
        print("Usage: python3 skill_search.py <keyword>")
        sys.exit(1)
    
    query = " ".join(sys.argv[1:])
    search_internal(query)
    search_external(query)
