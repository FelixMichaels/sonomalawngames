#!/usr/bin/env python3
"""Sonoma Lawn Games branded QR board cards. 300 DPI."""
import qrcode
from qrcode.constants import ERROR_CORRECT_H
from PIL import Image, ImageDraw, ImageFont

OUT = "/workspace/sonoma-lawn-games/qr-cards"

FOREST = "#1F3A2E"
CREAM = "#F8F5EE"
WALNUT = "#8C4A27"
TERR = "#B45309"
INK = "#1C1917"
WHITE = "#FFFFFF"
RULE_LINE = "#E4D9C8"

FRAUNCES = "/usr/share/fonts/truetype/sand-box/google/Fraunces/Fraunces-VariableFont_SOFT,WONK,opsz,wght.ttf"
SANS = "/usr/share/fonts/truetype/sand-box/google/Source Sans 3/SourceSans3-VariableFont_wght.ttf"

def fraunces(size, weight=700):
    f = ImageFont.truetype(FRAUNCES, size)
    try:
        f.set_variation_by_axes([0, 0, min(144, max(9, size * 72 / 300)), weight])
    except Exception:
        pass
    return f

def sans(size, weight=600):
    f = ImageFont.truetype(SANS, size)
    try:
        f.set_variation_by_axes([weight])
    except Exception:
        pass
    return f

GAMES = [
    {
        "slug": "cornhole",
        "name": "CORNHOLE",
        "url": "https://sonomalawngames.com/play/cornhole",
        "rules": [
            "27 ft apart (21 ft casual)",
            "3 pts in the hole",
            "1 pt on the board",
            "Cancellation scoring",
            "First to 21",
        ],
        "callout": "Scan for full rules + live scoreboard",
    },
    {
        "slug": "giant-jenga",
        "name": "GIANT JENGA",
        "url": "https://sonomalawngames.com/play/giant-jenga",
        "rules": [
            "One hand only",
            "Pull below the top complete row",
            "Stack on top",
            "Last clean pull before the crash wins",
        ],
        "callout": "Scan for full rules + turn counter",
    },
    {
        "slug": "giant-connect-four",
        "name": "GIANT CONNECT FOUR",
        "url": "https://sonomalawngames.com/play/giant-connect-four",
        "rules": [
            "Drop 1 disc per turn",
            "First to 4 in a row (across, down, or diagonal) wins",
            "Slide bottom bar to reset",
        ],
        "callout": "Scan for full rules + match tracker",
    },
]

FOOTER_1 = "Hosting an event in Sonoma County?"
FOOTER_2 = "Book these games at sonomalawngames.com"

def make_qr(url, target_px):
    qr = qrcode.QRCode(error_correction=ERROR_CORRECT_H, border=4)
    qr.add_data(url)
    qr.make(fit=True)
    modules = qr.modules_count  # without border
    total = modules + 8  # border 4 each side
    box = max(1, target_px // total)
    qr.box_size = box
    img = qr.make_image(fill_color="black", back_color="white").convert("RGB")
    return img, modules, box, qr.version

def text_w(draw, text, font):
    b = draw.textbbox((0, 0), text, font=font)
    return b[2] - b[0], b[3] - b[1], b

def fit_font(draw, text, maker, start, max_w, min_size=18):
    size = start
    while size > min_size:
        f = maker(size)
        w, h, _ = text_w(draw, text, f)
        if w <= max_w:
            return f
        size -= 2
    return maker(min_size)

def draw_centered(draw, text, font, cx, y, fill):
    b = draw.textbbox((0, 0), text, font=font)
    w = b[2] - b[0]
    draw.text((cx - w / 2 - b[0], y - b[1]), text, font=font, fill=fill)
    return b[3] - b[1]

def render_card(game, W, H):
    """Render one portrait card. Coordinates scale from a 1200x1800 design."""
    s = W / 1200.0
    img = Image.new("RGB", (W, H), CREAM)
    d = ImageDraw.Draw(img)
    boxes = {}

    def S(v):
        return int(round(v * s))

    # outer walnut frame
    m = S(28)
    d.rounded_rectangle([m, m, W - m - 1, H - m - 1], radius=S(28), outline=WALNUT, width=max(3, S(6)))
    inner = S(46)
    d.rounded_rectangle([inner, inner, W - inner - 1, H - inner - 1], radius=S(18), outline=FOREST, width=max(2, S(3)))

    # header band
    hx0, hy0, hx1, hy1 = S(62), S(58), W - S(62), S(214)
    d.rounded_rectangle([hx0, hy0, hx1, hy1], radius=S(16), fill=FOREST)
    brand_font = fit_font(d, "SONOMA LAWN GAMES", lambda n: fraunces(n, 700), S(78), hx1 - hx0 - S(70))
    # vertical center brand in header
    bb = d.textbbox((0, 0), "SONOMA LAWN GAMES", font=brand_font)
    bh = bb[3] - bb[1]
    by = hy0 + ((hy1 - hy0) - bh) / 2 - S(8)
    draw_centered(d, "SONOMA LAWN GAMES", brand_font, W / 2, by, CREAM)
    sub_font = sans(S(28), 650)
    draw_centered(d, "HOW TO PLAY", sub_font, W / 2, hy1 - S(48), "#E7C7A4")
    boxes["header"] = (hx0, hy0, hx1, hy1)

    # game name
    name_font = fit_font(d, game["name"], lambda n: fraunces(n, 650), S(92), W - S(180))
    name_top = S(236)
    nh = draw_centered(d, game["name"], name_font, W / 2, name_top, FOREST)
    boxes["name"] = (0, name_top, W, name_top + nh)

    # accent underline
    uy = name_top + nh + S(14)
    d.line([(W / 2 - S(90), uy), (W / 2 + S(90), uy)], fill=TERR, width=max(3, S(6)))

    # rules panel: exact summary, wrapped onto as few centered lines as fit
    rule_font = sans(S(36), 650)
    max_rule_w = W - S(190)
    sep = "   •   "
    def wrap(font):
        lines, cur = [], ""
        for item in game["rules"]:
            trial = item if not cur else cur + sep + item
            if text_w(d, trial, font)[0] <= max_rule_w:
                cur = trial
            else:
                if cur:
                    lines.append(cur)
                cur = item
        if cur:
            lines.append(cur)
        return lines
    lines = wrap(rule_font)
    # prefer at most 3 lines; shrink font if needed
    size = rule_font.size
    while len(lines) > 3 and size > S(26):
        size -= 2
        rule_font = sans(size, 650)
        lines = wrap(rule_font)
    line_h = S(48)
    panel_top = uy + S(16)
    panel_pad = S(16)
    panel_h = panel_pad * 2 + line_h * len(lines)
    px0, px1 = S(84), W - S(84)
    d.rounded_rectangle([px0, panel_top, px1, panel_top + panel_h], radius=S(16), fill=WHITE, outline=RULE_LINE, width=max(2, S(3)))
    y = panel_top + panel_pad
    for ln in lines:
        tw, th, tb = text_w(d, ln, rule_font)
        cy = y + line_h / 2
        d.text((W / 2 - tw / 2 - tb[0], cy - th / 2 - tb[1]), ln, font=rule_font, fill=INK)
        y += line_h
    boxes["rules"] = (px0, panel_top, px1, panel_top + panel_h)
    boxes["rule_lines"] = lines

    # footer band
    fy1 = H - S(62)
    fy0 = fy1 - S(140)
    d.rounded_rectangle([S(62), fy0, W - S(62), fy1], radius=S(16), fill=FOREST)
    ff = fit_font(d, FOOTER_2, lambda n: sans(n, 650), S(36), W - S(180))
    ff2 = fit_font(d, FOOTER_1, lambda n: sans(n, 600), S(34), W - S(180))
    draw_centered(d, FOOTER_1, ff2, W / 2, fy0 + S(26), CREAM)
    draw_centered(d, FOOTER_2, ff, W / 2, fy0 + S(76), "#E7C7A4")
    boxes["footer"] = (S(62), fy0, W - S(62), fy1)

    # callout sits above footer
    call_font = fit_font(d, game["callout"], lambda n: sans(n, 700), S(40), W - S(180))
    url_font = sans(S(28), 600)
    short = game["url"].replace("https://", "")
    call_h = S(48)
    url_h = S(36)
    call_block_bottom = fy0 - S(22)
    url_top = call_block_bottom - url_h
    call_top = url_top - S(10) - call_h
    draw_centered(d, game["callout"], call_font, W / 2, call_top, WALNUT)
    draw_centered(d, short, url_font, W / 2, url_top, FOREST)
    boxes["callout"] = (0, call_top, W, call_block_bottom)

    # QR fills remaining space, with a white quiet plate
    qr_area_top = panel_top + panel_h + S(16)
    qr_area_bottom = call_top - S(12)
    avail_h = qr_area_bottom - qr_area_top
    avail_w = W - S(150)
    target = int(min(avail_h, avail_w))
    qr_img, modules, box, version = make_qr(game["url"], target)
    qw, qh = qr_img.size
    # if slightly larger than area, shrink with nearest so modules stay square
    if qw > target:
        qr_img = qr_img.resize((target, target), Image.Resampling.NEAREST)
        qw, qh = qr_img.size
    qx = int((W - qw) / 2)
    qy = int(qr_area_top + (avail_h - qh) / 2)
    # white plate behind QR (extra quiet zone)
    pad = S(10)
    d.rounded_rectangle([qx - pad, qy - pad, qx + qw + pad, qy + qh + pad], radius=S(10), fill=WHITE, outline=RULE_LINE, width=max(2, S(2)))
    img.paste(qr_img, (qx, qy))
    boxes["qr"] = (qx, qy, qx + qw, qy + qh)
    boxes["qr_plate"] = (qx - pad, qy - pad, qx + qw + pad, qy + qh + pad)

    meta = {
        "modules": modules,
        "box": box,
        "version": version,
        "qr_px": qw,
        "qr_in": round(qw / 300, 2),
        "module_px": round(qw / (modules + 8), 2),
    }
    return img, boxes, meta

def overlaps(a, b, gap=0):
    return not (a[2] + gap <= b[0] or b[2] + gap <= a[0] or a[3] + gap <= b[1] or b[3] + gap <= a[1])

def check_layout(boxes, W, H):
    issues = []
    order = ["header", "name", "rules", "qr_plate", "callout", "footer"]
    for i in range(len(order) - 1):
        a, b = boxes[order[i]], boxes[order[i + 1]]
        if a[3] > b[1] + 1:
            issues.append(f"{order[i]} overlaps {order[i+1]}: {a} vs {b}")
    for k, b in boxes.items():
        if k == "rule_lines":
            continue
        if b[0] < 0 or b[1] < 0 or b[2] > W or b[3] > H:
            issues.append(f"{k} out of canvas: {b}")
    return issues

def main():
    import os, json
    os.makedirs(OUT, exist_ok=True)
    report = []
    rendered = {}
    for size_name, (W, H) in {"4x6": (1200, 1800), "3x4": (900, 1200)}.items():
        for g in GAMES:
            img, boxes, meta = render_card(g, W, H)
            issues = check_layout(boxes, W, H)
            path = f"{OUT}/{g['slug']}-qr-{size_name}.png"
            img.save(path, "PNG", dpi=(300, 300))
            rendered[(g["slug"], size_name)] = img
            report.append({
                "file": path,
                "size": img.size,
                "dpi": img.info.get("dpi"),
                "issues": issues,
                "boxes": {k: (v if k == "rule_lines" else [int(x) for x in v]) for k, v in boxes.items()},
                **meta,
                "url": g["url"],
            })
    with open(f"{OUT}/_layout-report.json", "w") as f:
        json.dump(report, f, indent=2)
    for r in report:
        print(r["file"].split("/")[-1], r["size"], "qr_in", r["qr_in"], "ver", r["version"], "mod_px", r["module_px"], "issues", r["issues"] or "none")

if __name__ == "__main__":
    main()
