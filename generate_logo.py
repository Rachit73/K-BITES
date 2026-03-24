from PIL import Image, ImageDraw
import math

# Create 200x200 image
img = Image.new('RGB', (200, 200), color='#FFF8F0')
draw = ImageDraw.Draw(img, 'RGBA')

# Draw orange sunburst rays
for angle in range(0, 360, 15):
    rad = math.radians(angle)
    x1 = 100 + 98 * math.cos(rad)
    y1 = 100 + 98 * math.sin(rad)
    x2 = 100 + 88 * math.cos(rad)
    y2 = 100 + 88 * math.sin(rad)
    draw.line([(x1, y1), (x2, y2)], fill='#FF9933', width=3)

# Orange background gradient
for r in range(88, -1, -2):
    color_intensity = int(255 * (r / 88))
    orange = (255, 100 + (color_intensity // 5), 0)
    draw.ellipse([100-r, 100-r, 100+r, 100+r], fill=orange)

# White border
draw.ellipse([2, 2, 198, 198], outline='white', width=5)

# === HEAD ===
head_color = '#D4915F'
draw.ellipse([62, 30, 138, 110], fill=head_color, outline='#6B5D52', width=2)

# Hair - brown
hair_points = [(65, 50), (62, 20), (80, 12), (100, 8), (120, 12), (138, 20), (135, 50), (130, 72), (120, 64), (100, 62), (80, 64), (70, 72)]
draw.polygon(hair_points, fill='#3E2723', outline='#2C2C2C')

# Hair highlights/shine
draw.ellipse([75, 22, 95, 42], fill='#5C4033', outline=None)
draw.ellipse([115, 20, 135, 40], fill='#5C4033', outline=None)

# === FACE ===
# Left eye
draw.ellipse([74, 56, 90, 72], fill='white', outline='#1A1A1A', width=2)
draw.ellipse([77, 59, 87, 69], fill='#1A1A1A')
draw.ellipse([82, 60, 86, 66], fill='white')
draw.ellipse([83, 61, 85, 65], fill='#1A1A1A')

# Right eye
draw.ellipse([110, 56, 126, 72], fill='white', outline='#1A1A1A', width=2)
draw.ellipse([113, 59, 123, 69], fill='#1A1A1A')
draw.ellipse([118, 60, 122, 66], fill='white')
draw.ellipse([119, 61, 121, 65], fill='#1A1A1A')

# Eyebrows
draw.arc([73, 50, 91, 60], 0, 180, fill='#3E2723', width=2)
draw.arc([109, 50, 127, 60], 0, 180, fill='#3E2723', width=2)

# Nose - simple triangle
draw.polygon([(100, 65), (97, 78), (100, 79), (103, 78)], fill='#C4926F')

# Big happy smile
draw.arc([76, 75, 124, 95], 0, 180, fill='#1A1A1A', width=4)

# === BODY ===
# Tank top - blue base
draw.ellipse([56, 100, 144, 170], fill='#0D5BA8', outline='#0D47A1', width=2)

# Tank top shoulder straps
draw.ellipse([70, 98, 80, 115], fill='#0D5BA8')
draw.ellipse([120, 98, 130, 115], fill='#0D5BA8')

# Tank top neck hole
draw.ellipse([80, 105, 120, 120], fill='#FFF8F0')

# Orange/red vertical stripes
stripes = [78, 88, 98, 108, 118]
for sx in stripes:
    draw.rectangle([sx, 115, sx+5, 165], fill='#FF6D35', outline='#1A1A1A', width=1)

# Blue pattern overlay (grid/checkered)
for py in range(120, 165, 12):
    for px in range(70, 130, 14):
        draw.rectangle([px, py, px+6, py+6], outline='#0D47A1', width=1)

# Belly visible
draw.ellipse([70, 140, 130, 160], fill='#D4915F', outline='#C4926F', width=1)

# Belly button
draw.ellipse([97, 148, 103, 154], fill='#8B6F47')

# Waistband
draw.ellipse([64, 160, 136, 168], fill='#8B7355', outline='#6B5A47', width=2)
draw.line([(68, 163), (132, 163)], fill='#A08060', width=1)

# === ARMS ===
# Left arm
draw.ellipse([48, 105, 76, 155], fill='#D4915F', outline='#8B6F47', width=2)
draw.ellipse([38, 135, 62, 162], fill='#D4915F', outline='#8B6F47', width=2)

# Right arm
draw.ellipse([124, 105, 152, 155], fill='#D4915F', outline='#8B6F47', width=2)
draw.ellipse([138, 125, 168, 158], fill='#D4915F', outline='#8B6F47', width=2)

# === BOWL IN RIGHT HAND ===
# Bowl rim
draw.ellipse([145, 68, 192, 98], fill='#A0714F', outline='#5C3D2E', width=3)

# Bowl body
draw.ellipse([148, 82, 189, 112], fill='#8B5A3C', outline='#5C3D2E', width=2)

# Bowl inside
draw.ellipse([152, 85, 185, 108], fill='#6B4423')

# === FRIES IN BOWL ===
fries = [
    (160, 58, 165, 82),
    (168, 54, 173, 84),
    (176, 58, 181, 82),
    (184, 60, 189, 80),
]

for f_x1, f_y1, f_x2, f_y2 in fries:
    draw.rectangle([f_x1, f_y1, f_x2, f_y2], fill='#FFD700', outline='#2C2C2C', width=1)

# === STEAM WISPS ===
steam_positions = [(162, 45), (172, 42), (182, 45)]
for sx, sy in steam_positions:
    draw.arc([sx-5, sy, sx+5, sy+20], 180, 360, fill='#FFED4E', width=2)
    draw.arc([sx-7, sy-8, sx+3, sy+12], 180, 360, fill='#FFED4E', width=1)

# Save image
img.save('images/logo.png')
print("✅ EXACT LOGO IMAGE GENERATED AND SAVED!")
print("📁 File: images/logo.png")
print("🎯 Your cartoon character mascot is ready!")
