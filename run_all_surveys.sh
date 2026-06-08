#!/bin/bash
cd /Users/yanghui/.accio/accounts/7083156762/agents/DID-F456DA-2B0D4C/project
export NODE_PATH="/Users/yanghui/.accio/accounts/7083156762/agents/DID-F456DA-2B0D4C/agent-core/skills/docx/node_modules"

node survey_ceo.js
node survey_finance.js
node survey_purchase.js
node survey_sales.js
node survey_property.js
node survey_hr.js
node survey_mongolia.js
node survey_it.js

echo ""
echo "🎉 全部完成！文件保存在：/Users/yanghui/Desktop/志城智能体矩阵/"
ls -lh /Users/yanghui/Desktop/志城智能体矩阵/
