#!/usr/bin/env python3
import json
from docx import Document

# Read the DOCX file
doc = Document('/vercel/sandbox/uploads/Ismaily Sporting Club Overview.docx')

# Extract all paragraphs
content = []
for para in doc.paragraphs:
    text = para.text.strip()
    if text:
        content.append(text)

# Save to JSON
with open('/vercel/sandbox/docx_content.json', 'w', encoding='utf-8') as f:
    json.dump(content, f, ensure_ascii=False, indent=2)

print(f"Extracted {len(content)} paragraphs")
print("\nFirst few paragraphs:")
for i, para in enumerate(content[:5]):
    print(f"{i+1}. {para}")
