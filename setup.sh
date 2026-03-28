#!/bin/bash
# FinCalcHub setup.sh
# Run: chmod +x setup.sh && ./setup.sh
# Creates project folder, initializes Next.js 15, installs dependencies, connects GitHub

set -e

PROJECT="fincalchub"
BASE="$HOME/Documents/projects"
PROJECT_PATH="$BASE/$PROJECT"
GITHUB_REPO="https://github.com/codemaina/fincalchub.git"

echo "======================================"
echo "FinCalcHub Setup Starting"
echo "======================================"

# 1. Create project folder
echo "Creating project folder..."
mkdir -p "$PROJECT_PATH"
cd "$PROJECT_PATH"

# 2. Initialize Next.js 15
echo "Initializing Next.js 15..."
npx create-next-app@latest . \
  --typescript \
  --tailwind \
  --app \
  --src-dir \
  --no-eslint \
  --import-alias "@/*" \
  --yes

# 3. Install dependencies
echo "Installing dependencies..."
npm install next-intl
npm install recharts
npm install swr
npm install yahoo-finance2
npm install --save-dev @types/node

# 4. Copy CLAUDE.md to project
echo "Copying CLAUDE.md..."
cp "$(dirname "$0")/CLAUDE.md" "$PROJECT_PATH/CLAUDE.md"

# 5. Create .env.local template
echo "Creating .env.local..."
cat > "$PROJECT_PATH/.env.local" << 'EOF'
# FRED API (free — https://fred.stlouisfed.org/docs/api/api_key.html)
FRED_API_KEY=

# ExchangeRate-API (free 1500/month — https://www.exchangerate-api.com)
EXCHANGE_RATE_API_KEY=

# Formspree (free 50/month — https://formspree.io)
FORMSPREE_ID=

# Google AdSense
NEXT_PUBLIC_ADSENSE_ID=ca-pub-XXXXXXXXXX
EOF

# 6. Create public folders
mkdir -p "$PROJECT_PATH/public/icons"

# 7. Connect GitHub
echo "Connecting GitHub..."
git config user.email "264125230+codemaina@users.noreply.github.com"
git config user.name "DanonLabs"
git remote add origin $GITHUB_REPO 2>/dev/null || git remote set-url origin $GITHUB_REPO
git add -A
git commit -m "initial: FinCalcHub Next.js 15 setup"
git branch -M main
git push -u origin main

echo "======================================"
echo "Setup complete!"
echo ""
echo "Project: $PROJECT_PATH"
echo ""
echo "Next step:"
echo "cd $PROJECT_PATH && claude --dangerously-skip-permissions"
echo ""
echo "Then paste the build prompt from CLAUDE.md"
echo "======================================"
