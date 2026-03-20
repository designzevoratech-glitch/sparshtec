import os
import re

ppt_dir = r"d:\Sparshtech\pptx_extracted\ppt\slides"

slide_files = [f for f in os.listdir(ppt_dir) if f.startswith('slide') and f.endswith('.xml')]
# Sort them by slide number
slide_files.sort(key=lambda x: int(re.search(r'\d+', x).group()))

print("--- PPT CONTENT ---")
for file in slide_files:
    file_path = os.path.join(ppt_dir, file)
    with open(file_path, 'r', encoding='utf-8') as f:
        content = f.read()
        # Extract all text inside <a:t>...</a:t>
        texts = re.findall(r'<a:t>(.*?)</a:t>', content)
        if texts:
            print(f"\n[{file}]")
            for t in texts:
                if t.strip():
                    print("- " + t.strip())
