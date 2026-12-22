#!/bin/bash
# Copies ONLY web assets into _site (allowlist by extension, denylist of dirs). Used by .github/workflows/pages.yml.
# 02.12.2026 incident: the legacy Pages build published every file of the branch (RUNBOOK, SECURITY, traps, memory, wrangler.toml).
set -euo pipefail
SRC=${1:-.}; OUT=${2:-_site}; rm -rf "$OUT"; mkdir -p "$OUT"; OUT=$(cd "$OUT" && pwd)
cd "$SRC"
git ls-files -z | while IFS= read -r -d '' f; do
  case "$f" in
    .*|*/.*|_site/*|etl/*|supabase/*|*/supabase/*|scripts/*|*/db/*|db/*|__pycache__/*|memory/*|*/memory/*|node_modules/*|*/node_modules/*) continue;;
    cf-migration/*|cloudflare/*|barpi-auth/*|*/migrations/*|AUDIT*|*/AUDIT*) continue;;
  esac
  lc=$(printf %s "$f" | tr "[:upper:]" "[:lower:]"); case "$lc" in
    *.html|*.htm|*.js|*.mjs|*.css|*.json|*.svg|*.png|*.jpg|*.jpeg|*.webp|*.avif|*.gif|*.ico|*.woff|*.woff2|*.ttf|*.otf|*.xml|*.webmanifest|*.pdf|*.mp4|*.webm|*.mp3|robots.txt|*/robots.txt|humans.txt|cname) ;;
    *) continue;;
  esac
  case "$lc" in package.json|*/package.json|package-lock.json|*/package-lock.json|tsconfig.json|*/tsconfig.json|*wrangler*|cf-access-policy.json) continue;; esac
  mkdir -p "$OUT/$(dirname "$f")"; cp -p "$f" "$OUT/$f"
done
# The logo archive is the only published .zip: linked from index.html and sections/logo.html. No general *.zip rule.
LOGOS=assets/dreamcar-logos.zip
if [ -f "$LOGOS" ]; then mkdir -p "$OUT/assets"; cp -p "$LOGOS" "$OUT/$LOGOS"; fi
touch "$OUT/.nojekyll"
echo "site: $(find "$OUT" -type f | wc -l) files"
