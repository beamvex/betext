#!/bin/bash


# Assign arguments to variables
OLD_EXT="ts"
NEW_EXT="js"
COMMAND="npx tsc"

# Loop through all files with the old extension
for file in src/*."$OLD_EXT"; do
    # Check if files with the old extension exist
    if [ -e "$file" ]; then

        # Get the base name of the file (without the extension)
        BASENAME=$(basename "$file" ".$OLD_EXT")

        # Run the command on the file
        $COMMAND "$file" --outfile "dist/$BASENAME.$NEW_EXT" --module system --lib es2015 --lib dom
        
        # Rename the file with the new extension
        
        echo "Processed: $file -> $BASENAME.$NEW_EXT"
    else
        echo "No files with extension .$OLD_EXT found."
        exit 1
    fi
done



echo "copying"
mkdir -p /mnt/c/software/betext/

cp manifest.json /mnt/c/software/betext/
cp *.html /mnt/c/software/betext/
cp *.css /mnt/c/software/betext/

cp -r icons /mnt/c/software/betext/
cp -r dist /mnt/c/software/betext/