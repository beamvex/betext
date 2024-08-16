#!/bin/bash

npx tsc

echo "copying"
mkdir -p /mnt/c/software/betext/
cp manifest.json /mnt/c/software/betext/
cp popup.html /mnt/c/software/betext/
cp devtools.* /mnt/c/software/betext/
cp panel.* /mnt/c/software/betext/

cp -r icons /mnt/c/software/betext/
cp -r dist /mnt/c/software/betext/