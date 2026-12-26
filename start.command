#!/usr/bin/env bash
set -euo pipefail

cd "$(dirname "$0")"

if ! command -v node >/dev/null 2>&1; then
  echo "[错误] 未检测到 Node.js，请先安装 Node.js (https://nodejs.org/ 或 brew install node) 后重试。"
  read -r -p "按回车键退出..."
  exit 1
fi

echo "正在启动 Java Playground PPT..."
node server.js --open
