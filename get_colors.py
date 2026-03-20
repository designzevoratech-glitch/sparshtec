from PIL import Image

def get_colors(image_path):
    img = Image.open(image_path).convert('RGB')
    # Resize to speed up and average colors a bit
    img = img.resize((100, 100))
    colors = img.getcolors(maxcolors=10000)
    
    sorted_colors = sorted(colors, key=lambda x: x[0], reverse=True)
    
    print("Top 10 colors:")
    for count, color in sorted_colors[:10]:
        # skip near white
        if color[0] > 240 and color[1] > 240 and color[2] > 240:
            continue
        # skip near black
        if color[0] < 20 and color[1] < 20 and color[2] < 20:
            continue
        print(f"#{color[0]:02x}{color[1]:02x}{color[2]:02x} ({count} pixels)")

if __name__ == "__main__":
    get_colors(r"d:\Sparshtech\pptx_extracted\ppt\media\image2.png")
