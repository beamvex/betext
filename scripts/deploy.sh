#!/bin/bash

npx esbuild src/* --outdir=dist/ --bundle

echo "$(date) copying"
mkdir -p /mnt/c/software/betext/

cp manifest.json /mnt/c/software/betext/
cp *.html /mnt/c/software/betext/
cp *.css /mnt/c/software/betext/

cp -r icons /mnt/c/software/betext/
cp -r dist /mnt/c/software/betext/