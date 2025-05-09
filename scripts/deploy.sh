#!/bin/bash

npx esbuild src/* --outdir=dist/ --bundle

echo "$(date) copying"

# Detect if running in WSL
if uname -r | grep -q "WSL"; then
    TARGET_DIR="/mnt/c/software/betext"
else
    TARGET_DIR="$HOME/.local/share/betext"
fi

mkdir -p "$TARGET_DIR"

cp manifest.json "$TARGET_DIR"/
cp *.html "$TARGET_DIR"/
cp *.css "$TARGET_DIR"/

cp -r icons "$TARGET_DIR"/
cp -r dist "$TARGET_DIR"/