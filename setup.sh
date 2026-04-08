#!/bin/bash
# ═══════════════════════════════════════════════════════
#  DAKU PEED GOD MODE 2080 — AUTO-SETUP SCRIPT
#  Run: bash setup.sh
# ═══════════════════════════════════════════════════════

echo ""
echo "⚡⚡⚡  DAKU PEED GOD MODE 2080 — INITIALIZING  ⚡⚡⚡"
echo ""

# Check Node
if ! command -v node &> /dev/null; then
  echo "❌  Node.js not found. Install from https://nodejs.org (v18+)"
  exit 1
fi

echo "✅  Node.js: $(node --version)"
echo "✅  npm: $(npm --version)"
echo ""

# Install dependencies
echo "📦  Installing God Mode dependencies..."
npm install

echo ""
echo "🔑  Setting up environment..."

# Copy env template if .env.local doesn't exist
if [ ! -f ".env.local" ]; then
  cp .env.local.example .env.local
  echo "⚠️   .env.local created from template."
  echo "     → Fill in your Supabase keys and SMTP credentials!"
else
  echo "✅  .env.local already exists."
fi

echo ""
echo "🚀  Starting Dev Server..."
echo "     → http://localhost:3000"
echo ""

npm run dev
