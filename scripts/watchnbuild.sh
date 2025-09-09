#!/bin/bash

# Customize your path and script
path_to_watch="./src"
script_to_run="./scripts/deploy.sh"

${script_to_run}

inotifywait -m -e create,delete,modify,move "$path_to_watch" *.css *.html *.json |
while read -r directory events filename; do
    echo "Event detected: $events on $filename"
    echo "Running script..."
    bash "$script_to_run"
done
