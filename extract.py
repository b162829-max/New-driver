import zipfile
import os

zip_file = None

for file in os.listdir("."):
    if file.endswith(".zip"):
        zip_file = file
        break

if zip_file:
    with zipfile.ZipFile(zip_file, "r") as z:
        z.extractall(".")
    print("ZIP extracted successfully!")
else:
    print("ZIP file not found!")
