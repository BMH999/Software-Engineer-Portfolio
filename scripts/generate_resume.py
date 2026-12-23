import os
from reportlab.lib.pagesizes import A4
from reportlab.lib import colors
from reportlab.pdfgen import canvas
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.lib.fonts import addMapping
from reportlab.platypus import Paragraph
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.enums import TA_LEFT

# Register Segoe UI fonts
pdfmetrics.registerFont(TTFont("Segoe", r"C:\Windows\Fonts\segoeui.ttf"))
pdfmetrics.registerFont(TTFont("Segoe-Bold", r"C:\Windows\Fonts\segoeuib.ttf"))
pdfmetrics.registerFont(TTFont("Segoe-Italic", r"C:\Windows\Fonts\segoeuii.ttf"))

addMapping("Segoe", 0, 0, "Segoe")
addMapping("Segoe", 1, 0, "Segoe-Bold")
addMapping("Segoe", 0, 1, "Segoe-Italic")
addMapping("Segoe", 1, 1, "Segoe-Bold")

# Keep generated drafts separate from the supplied portfolio PDF.
os.makedirs("build", exist_ok=True)
OUTPUT_PDF = "build/resume-draft.pdf"
PAGE_WIDTH, PAGE_HEIGHT = A4  # 595.28 x 841.89

# Palette matching the clean light resume
HEADER_BG = colors.HexColor("#363636")
SIDEBAR_BG = colors.HexColor("#F3F3F3")
MAIN_BG = colors.HexColor("#FFFFFF")
DIVIDER = colors.HexColor("#E0E0E0")

TEXT_WHITE = colors.HexColor("#FFFFFF")
TEXT_SUB = colors.HexColor("#D4D4D8")
TEXT_DARK = colors.HexColor("#222222")
TEXT_BODY = colors.HexColor("#444444")
TEXT_MUTED = colors.HexColor("#666666")

HEADER_H = 152.0
SPLIT_X = 224.0

c = canvas.Canvas(OUTPUT_PDF, pagesize=A4)
c.setTitle("Bhone Myat Hein - Senior Software Engineer Resume")
c.setAuthor("Bhone Myat Hein")
c.setSubject("Senior Software Engineer Resume")

# ── Backgrounds ───────────────────────────────────────────────────────────────
c.setFillColor(SIDEBAR_BG)
c.rect(0, 0, SPLIT_X, PAGE_HEIGHT - HEADER_H, fill=True, stroke=False)

c.setFillColor(MAIN_BG)
c.rect(SPLIT_X, 0, PAGE_WIDTH - SPLIT_X, PAGE_HEIGHT - HEADER_H, fill=True, stroke=False)

c.setStrokeColor(DIVIDER)
c.setLineWidth(0.75)
c.line(SPLIT_X, 0, SPLIT_X, PAGE_HEIGHT - HEADER_H)

c.setFillColor(HEADER_BG)
c.rect(0, PAGE_HEIGHT - HEADER_H, PAGE_WIDTH, HEADER_H, fill=True, stroke=False)

# ── Header: Circular Photo + Name / Title ─────────────────────────────────────
photo_path = "public/profile.jpg"
cx, cy, radius = 112.0, PAGE_HEIGHT - HEADER_H / 2, 52.0
if os.path.exists(photo_path):
    c.saveState()
    path = c.beginPath()
    path.circle(cx, cy, radius)
    c.clipPath(path, stroke=0, fill=0)
    c.drawImage(
        photo_path,
        cx - radius,
        cy - radius,
        width=radius * 2,
        height=radius * 2,
        preserveAspectRatio=True,
        mask="auto",
    )
    c.restoreState()
    c.setStrokeColor(colors.HexColor("#525252"))
    c.setLineWidth(1.5)
    c.circle(cx, cy, radius, fill=False, stroke=True)

c.setFillColor(TEXT_WHITE)
c.setFont("Segoe-Bold", 30)
c.drawString(228, PAGE_HEIGHT - 74, "Bhone Myat Hein")

c.setFillColor(TEXT_SUB)
c.setFont("Segoe", 14)
c.drawString(229, PAGE_HEIGHT - 99, "Senior Software Engineer")

styles = getSampleStyleSheet()


def section_heading(x: float, y: float, title: str):
    c.setFillColor(TEXT_DARK)
    c.setFont("Segoe-Bold", 11.5)
    spaced = " ".join(list(title.upper())) + " :"
    c.drawString(x, y, spaced)
    return y - 20


# ── Left Sidebar: Contact, Skills, Education, Language ────────────────────────
lx = 34.0
lw = SPLIT_X - lx - 22.0
ly = PAGE_HEIGHT - HEADER_H - 36.0

# Contact
ly = section_heading(lx, ly, "CONTACT")

contact_items = [
    ("Phone", "+959775386728", "tel:+959775386728"),
    ("Email", "bhonemyathein999@gmail.com", "mailto:bhonemyathein999@gmail.com"),
    ("Location", "Mayangone, Yangon, Myanmar", None),
]

for label, val, link in contact_items:
    c.setFillColor(TEXT_MUTED)
    c.setFont("Segoe-Bold", 7.8)
    c.drawString(lx, ly, label.upper())
    c.setFillColor(TEXT_BODY)
    c.setFont("Segoe", 9.0)
    c.drawString(lx, ly - 11.5, val)
    if link:
        vw = c.stringWidth(val, "Segoe", 9.0)
        c.linkURL(link, (lx, ly - 14, lx + vw, ly - 2), relative=0)
    ly -= 28.0

ly -= 10.0

# Skills
ly = section_heading(lx, ly, "SKILLS")
skills = [
    "Flutter & Dart",
    "React Native",
    "Kotlin (Android)",
    "Swift (iOS)",
    "Next.js & TypeScript",
    "PHP Laravel",
    "PostgreSQL & MySQL",
    "Prisma ORM",
    "Vercel & AWS EC2",
    "Docker & Git",
    "RESTful APIs",
]
c.setFillColor(TEXT_BODY)
c.setFont("Segoe", 9.5)
for sk in skills:
    c.drawString(lx + 2, ly, f"•   {sk}")
    ly -= 17.5

ly -= 16.0

# Education
ly = section_heading(lx, ly, "EDUCATION")
edu_style = ParagraphStyle(
    "EduTitle",
    parent=styles["Normal"],
    fontName="Segoe-Bold",
    fontSize=9.2,
    leading=12.5,
    textColor=TEXT_DARK,
)
p_edu = Paragraph("UNIVERSITY OF COMPUTER<br/>STUDIES (MEIKTILA)", edu_style)
_, h_edu = p_edu.wrap(lw, 60)
p_edu.drawOn(c, lx, ly - h_edu + 8)
ly -= h_edu + 8

c.setFillColor(TEXT_DARK)
c.setFont("Segoe-Bold", 8.8)
c.drawString(lx, ly, "Study: Dec 2022 – April 2025")
ly -= 13
c.drawString(lx, ly, "Graduated: Jan 2026")
ly -= 16

c.setFillColor(TEXT_BODY)
c.setFont("Segoe", 9.0)
c.drawString(lx + 2, ly, "•  Bachelor of Computer Science (B.C.S.C.)")
ly -= 30

# Language
ly = section_heading(lx, ly, "LANGUAGE")
langs = [
    "Burmese (Native)",
    "English (Proficient)",
    "Japanese (N5)",
]
c.setFillColor(TEXT_BODY)
c.setFont("Segoe", 9.5)
for lang in langs:
    c.drawString(lx + 2, ly, f"•   {lang}")
    ly -= 17.5

# ── Right Column: Profile & Experience ────────────────────────────────────────
rx = SPLIT_X + 30.0
rw = PAGE_WIDTH - rx - 32.0
ry = PAGE_HEIGHT - HEADER_H - 36.0

# Profile
ry = section_heading(rx, ry, "PROFILE")
profile_style = ParagraphStyle(
    "ProfileStyle",
    parent=styles["Normal"],
    fontName="Segoe",
    fontSize=9.6,
    leading=14.2,
    textColor=TEXT_BODY,
    alignment=TA_LEFT,
)
p_prof = Paragraph(
    "Senior software engineer with a B.C.Sc. and experience building web and "
    "mobile apps. I use Flutter and React Native for cross-platform apps, "
    "Kotlin for Android, and Swift for iOS. I write code independently and "
    "with AI assistance. I founded Blessing Dot Else and published three "
    "Android apps on APKPure.",
    profile_style,
)
_, h_prof = p_prof.wrap(rw, 160)
p_prof.drawOn(c, rx, ry - h_prof + 8)
ry -= h_prof + 20

# Experience
ry = section_heading(rx, ry, "EXPERIENCE")

bullet_style = ParagraphStyle(
    "ExpBullet",
    parent=styles["Normal"],
    fontName="Segoe",
    fontSize=8.9,
    leading=12.4,
    leftIndent=12,
    firstLineIndent=-10,
    spaceAfter=3,
    textColor=TEXT_BODY,
)

experiences = [
    (
        "SENIOR DEVELOPER  |  MAY 2025 – PRESENT",
        "FutureHub Myanmar",
        [
            "Built ZayMate POS (offline Flutter POS & inventory app with SQLite & Excel export).",
            "Developed and maintained KH PAS IDMS, MM PAS IDMS, Shining Star SR, and location-based Delivery Android APKs.",
            "Architected a Full-Stack Social Media Automation Suite (Next.js frontend/backend, React Native app, PostgreSQL, AWS storage) to schedule and auto-upload videos & images to Facebook and TikTok.",
        ],
    ),
    (
        "FOUNDER & FULL-STACK DEVELOPER  |  OCT 2026 – PRESENT",
        "Blessing Dot Else (BDE Platform)",
        [
            'Built a 24/7 top-up platform for web and <link href="https://apkpure.com/p/com.blessingdotelse.app"><u>Android on APKPure</u></link>.',
            "Engineered automated payment slip verification and duplicate transaction locking.",
        ],
    ),
    (
        "FREELANCE DEVELOPER  |  DEC 2022 – APR 2025",
        "Freelance & Online Study (UCS Meiktila)",
        [
            "Completed 2.5 years of B.C.Sc degree coursework alongside specialized online engineering classes.",
            "Delivered freelance Flutter mobile and web applications with REST APIs and offline databases.",
        ],
    ),
    (
        "JUNIOR DEVELOPER  |  JUL 2022 – NOV 2022",
        "Efficient Soft",
        [
            "Maintained and resolved production issues for Quick Food (Customer & Rider apps), a live nationwide food delivery platform in Myanmar.",
            "Built the end-to-end Telehealth app featuring dual Patient & Doctor roles, live video consultations, booking, scheduling, and REST API auth.",
        ],
    ),
]

for role_line, org, bullets in experiences:
    c.setFillColor(TEXT_DARK)
    c.setFont("Segoe-Bold", 9.2)
    c.drawString(rx, ry, role_line)
    ry -= 12.5

    c.setFillColor(TEXT_DARK)
    c.setFont("Segoe-Bold", 9.2)
    c.drawString(rx, ry, org)
    ry -= 8.5

    for b in bullets:
        p = Paragraph(f"•&nbsp;&nbsp;{b}", bullet_style)
        _, h_b = p.wrap(rw, 120)
        p.drawOn(c, rx, ry - h_b)
        ry -= h_b + 2.5

    ry -= 10

c.save()
print(f"Generated {OUTPUT_PDF} successfully! Final ry = {ry:.1f}, ly = {ly:.1f}")
