import argparse
from datetime import datetime
import html
import json
import os
import re

WORKSPACE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MD_PATH = os.path.join(WORKSPACE, "CDS522_开卷终极速查宝典_中英双语.md")
HTML_PATH = os.path.join(WORKSPACE, "CDS522_开卷终极速查宝典_A4打印版.html")
GUIDE_JS_PATH = os.path.join(WORKSPACE, "study-hub", "data", "openbook_guide.js")


def slugify_heading(text):
    # Match GitHub-style heading anchors roughly or map exact module ids
    s = text.strip().lower()
    s = re.sub(r"[^\w\u4e00-\u9fff\- ]+", "", s)
    s = s.replace(" ", "-")
    return s


def clean_math_inline(s):
    # Convert simple LaTeX math spans $...$ into crisp offline HTML
    def repl(m):
        expr = m.group(1)
        expr = expr.replace(r"\to", "→")
        expr = expr.replace(r"\not\Rightarrow", "⇏")
        expr = expr.replace(r"\Rightarrow", "⇒")
        expr = expr.replace(r"\ge", "≥")
        expr = expr.replace(r"\le", "≤")
        expr = expr.replace(r"\ll", "≪")
        expr = expr.replace(r"\gg", "≫")
        return f'<span class="math-span">{html.escape(expr)}</span>'
    return re.sub(r"\$([^$]+?)\$", repl, s)


SVG_DIAGRAMS = {
    "CROWS_FOOT_SYMBOLS": """<svg viewBox="0 0 760 148" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Crow's Foot Cardinality Symbols">
  <g font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', sans-serif">
    <!-- Card 1: || (1..1) -->
    <rect x="6" y="6" width="178" height="136" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.4"/>
    <text x="95" y="25" text-anchor="middle" font-size="13" font-weight="800" fill="#991b1b">||  (1..1)</text>
    <line x1="22" y1="58" x2="112" y2="58" stroke="#1e293b" stroke-width="2.2"/>
    <line x1="94" y1="47" x2="94" y2="69" stroke="#991b1b" stroke-width="2.4"/>
    <line x1="104" y1="47" x2="104" y2="69" stroke="#991b1b" stroke-width="2.4"/>
    <rect x="112" y="40" width="56" height="36" rx="4" fill="#eef2ff" stroke="#4f46e5" stroke-width="1.8"/>
    <text x="140" y="62" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">ENTITY</text>
    <text x="95" y="96" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">One and only one</text>
    <text x="95" y="114" text-anchor="middle" font-size="11" fill="#475569">最小1 · 最大1（必选唯一）</text>
    <text x="95" y="131" text-anchor="middle" font-size="10" fill="#64748b">双竖线=强制单值</text>

    <!-- Card 2: |o (0..1) -->
    <rect x="196" y="6" width="178" height="136" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.4"/>
    <text x="285" y="25" text-anchor="middle" font-size="13" font-weight="800" fill="#1d4ed8">|o  (0..1)</text>
    <line x1="212" y1="58" x2="302" y2="58" stroke="#1e293b" stroke-width="2.2"/>
    <circle cx="277" cy="58" r="5.5" fill="#ffffff" stroke="#1d4ed8" stroke-width="2.2"/>
    <line x1="292" y1="47" x2="292" y2="69" stroke="#1d4ed8" stroke-width="2.4"/>
    <rect x="302" y="40" width="56" height="36" rx="4" fill="#eef2ff" stroke="#4f46e5" stroke-width="1.8"/>
    <text x="330" y="62" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">ENTITY</text>
    <text x="285" y="96" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">Zero or one</text>
    <text x="285" y="114" text-anchor="middle" font-size="11" fill="#475569">最小0 · 最大1（可选单值）</text>
    <text x="285" y="131" text-anchor="middle" font-size="10" fill="#64748b">圆圈=可为0 · 竖线=最多1</text>

    <!-- Card 3: |< (1..N) -->
    <rect x="386" y="6" width="178" height="136" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.4"/>
    <text x="475" y="25" text-anchor="middle" font-size="13" font-weight="800" fill="#0f766e">|&lt;  (1..N)</text>
    <line x1="402" y1="58" x2="492" y2="58" stroke="#1e293b" stroke-width="2.2"/>
    <line x1="467" y1="47" x2="467" y2="69" stroke="#0f766e" stroke-width="2.4"/>
    <line x1="474" y1="58" x2="492" y2="47" stroke="#0f766e" stroke-width="2.2"/>
    <line x1="474" y1="58" x2="492" y2="69" stroke="#0f766e" stroke-width="2.2"/>
    <rect x="492" y="40" width="56" height="36" rx="4" fill="#eef2ff" stroke="#4f46e5" stroke-width="1.8"/>
    <text x="520" y="62" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">ENTITY</text>
    <text x="475" y="96" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">One or many</text>
    <text x="475" y="114" text-anchor="middle" font-size="11" fill="#475569">最小1 · 最大多（至少1个）</text>
    <text x="475" y="131" text-anchor="middle" font-size="10" fill="#64748b">竖线=至少1 · 乌鸦脚=多</text>

    <!-- Card 4: o< (0..N) -->
    <rect x="576" y="6" width="178" height="136" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.4"/>
    <text x="665" y="25" text-anchor="middle" font-size="13" font-weight="800" fill="#b45309">o&lt;  (0..N)</text>
    <line x1="592" y1="58" x2="682" y2="58" stroke="#1e293b" stroke-width="2.2"/>
    <circle cx="655" cy="58" r="5.5" fill="#ffffff" stroke="#b45309" stroke-width="2.2"/>
    <line x1="664" y1="58" x2="682" y2="47" stroke="#b45309" stroke-width="2.2"/>
    <line x1="664" y1="58" x2="682" y2="69" stroke="#b45309" stroke-width="2.2"/>
    <rect x="682" y="40" width="56" height="36" rx="4" fill="#eef2ff" stroke="#4f46e5" stroke-width="1.8"/>
    <text x="710" y="62" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">ENTITY</text>
    <text x="665" y="96" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">Zero or many</text>
    <text x="665" y="114" text-anchor="middle" font-size="11" fill="#475569">最小0 · 最大多（可选多个）</text>
    <text x="665" y="131" text-anchor="middle" font-size="10" fill="#64748b">圆圈=可为0 · 乌鸦脚=多</text>
  </g>
</svg>""",

    "ER_BIDIRECTIONAL_EXAMPLE": """<svg viewBox="0 0 760 228" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Bidirectional ER Diagram Reading, Weak Entity, and Recursive Relationship">
  <g font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', sans-serif">
    <!-- Left Panel: Bidirectional Example -->
    <rect x="6" y="6" width="446" height="216" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.4"/>
    <text x="229" y="24" text-anchor="middle" font-size="12" font-weight="800" fill="#991b1b">经典双向读图示例（DEPARTMENT / INSTRUCTOR / COURSE）</text>

    <!-- DEPARTMENT box -->
    <rect x="26" y="38" width="132" height="44" rx="5" fill="#eef2ff" stroke="#6366f1" stroke-width="1.8"/>
    <text x="92" y="65" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">DEPARTMENT</text>

    <!-- INSTRUCTOR box -->
    <rect x="296" y="38" width="132" height="44" rx="5" fill="#eef2ff" stroke="#6366f1" stroke-width="1.8"/>
    <text x="362" y="65" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">INSTRUCTOR</text>

    <!-- COURSE box -->
    <rect x="166" y="142" width="122" height="44" rx="5" fill="#eef2ff" stroke="#6366f1" stroke-width="1.8"/>
    <text x="227" y="169" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">COURSE</text>

    <!-- Left elbow: DEPARTMENT ||--|< COURSE (offers) -->
    <polyline points="92,82 92,164 166,164" fill="none" stroke="#334155" stroke-width="2"/>
    <line x1="81" y1="90" x2="103" y2="90" stroke="#991b1b" stroke-width="2.3"/>
    <line x1="81" y1="98" x2="103" y2="98" stroke="#991b1b" stroke-width="2.3"/>
    <line x1="141" y1="153" x2="141" y2="175" stroke="#0f766e" stroke-width="2.3"/>
    <line x1="148" y1="164" x2="166" y2="153" stroke="#0f766e" stroke-width="2.2"/>
    <line x1="148" y1="164" x2="166" y2="175" stroke="#0f766e" stroke-width="2.2"/>
    <text x="72" y="132" text-anchor="end" font-size="11.5" font-weight="700" fill="#334155">offers</text>
    <text x="112" y="99" font-size="10.5" font-weight="700" fill="#991b1b">1..1</text>
    <text x="128" y="149" font-size="10.5" font-weight="700" fill="#0f766e">1..N</text>

    <!-- Right elbow: INSTRUCTOR |o--o< COURSE (teaches) -->
    <polyline points="362,82 362,164 288,164" fill="none" stroke="#334155" stroke-width="2"/>
    <line x1="351" y1="90" x2="373" y2="90" stroke="#1d4ed8" stroke-width="2.3"/>
    <circle cx="362" cy="104" r="5.5" fill="#ffffff" stroke="#1d4ed8" stroke-width="2.2"/>
    <circle cx="315" cy="164" r="5.5" fill="#ffffff" stroke="#b45309" stroke-width="2.2"/>
    <line x1="306" y1="164" x2="288" y2="153" stroke="#b45309" stroke-width="2.2"/>
    <line x1="306" y1="164" x2="288" y2="175" stroke="#b45309" stroke-width="2.2"/>
    <text x="380" y="132" text-anchor="start" font-size="11.5" font-weight="700" fill="#334155">teaches</text>
    <text x="338" y="99" text-anchor="end" font-size="10.5" font-weight="700" fill="#1d4ed8">0..1</text>
    <text x="322" y="149" font-size="10.5" font-weight="700" fill="#b45309">0..N</text>

    <text x="229" y="208" text-anchor="middle" font-size="11" fill="#475569">口诀：从 A 读向 B，直接看紧贴 B 框边的符号（先看最大，再看最小）</text>

    <!-- Right Top Card: Weak Entity -->
    <rect x="462" y="6" width="292" height="104" rx="8" fill="#faf8f4" stroke="#cbd5e1" stroke-width="1.4"/>
    <text x="608" y="24" text-anchor="middle" font-size="11.5" font-weight="800" fill="#991b1b">Weak Entity 弱实体（双边框标识）</text>
    <rect x="476" y="42" width="84" height="34" rx="4" fill="#eef2ff" stroke="#4f46e5" stroke-width="1.6"/>
    <text x="518" y="63" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">BUILDING</text>
    <line x1="560" y1="59" x2="634" y2="59" stroke="#334155" stroke-width="2"/>
    <line x1="568" y1="50" x2="568" y2="68" stroke="#991b1b" stroke-width="2"/>
    <line x1="575" y1="50" x2="575" y2="68" stroke="#991b1b" stroke-width="2"/>
    <line x1="611" y1="50" x2="611" y2="68" stroke="#0f766e" stroke-width="2"/>
    <line x1="618" y1="59" x2="634" y2="50" stroke="#0f766e" stroke-width="2"/>
    <line x1="618" y1="59" x2="634" y2="68" stroke="#0f766e" stroke-width="2"/>
    <rect x="634" y="38" width="106" height="42" rx="4" fill="#fffbeb" stroke="#d97706" stroke-width="1.8"/>
    <rect x="638" y="42" width="98" height="34" rx="2" fill="none" stroke="#d97706" stroke-width="1.2"/>
    <text x="687" y="63" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">ROOM (弱)</text>
    <text x="608" y="98" text-anchor="middle" font-size="10.5" fill="#475569">PK = (building_id [PK,FK], room_no [PK])</text>

    <!-- Right Bottom Card: Unary Recursive -->
    <rect x="462" y="118" width="292" height="104" rx="8" fill="#faf8f4" stroke="#cbd5e1" stroke-width="1.4"/>
    <text x="608" y="136" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1d4ed8">Unary Recursive 一元递归（自关联）</text>
    <rect x="478" y="152" width="106" height="42" rx="4" fill="#eef2ff" stroke="#4f46e5" stroke-width="1.8"/>
    <text x="531" y="177" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">EMPLOYEE</text>
    <polyline points="584,160 652,160 652,188 584,188" fill="none" stroke="#334155" stroke-width="2"/>
    <line x1="592" y1="152" x2="592" y2="168" stroke="#1d4ed8" stroke-width="2"/>
    <circle cx="604" cy="160" r="4.5" fill="#fff" stroke="#1d4ed8" stroke-width="2"/>
    <circle cx="606" cy="188" r="4.5" fill="#fff" stroke="#b45309" stroke-width="2"/>
    <line x1="598" y1="188" x2="584" y2="180" stroke="#b45309" stroke-width="2"/>
    <line x1="598" y1="188" x2="584" y2="196" stroke="#b45309" stroke-width="2"/>
    <text x="660" y="170" font-size="10.5" font-weight="700" fill="#334155">manages</text>
    <text x="660" y="185" font-size="10" fill="#475569">0..1 主管 / 0..N 下属</text>
    <text x="608" y="212" text-anchor="middle" font-size="10.5" fill="#475569">转表加自引用外键: manager_id → EMPLOYEE</text>
  </g>
</svg>""",

    "EER_FOUR_COMBOS": """<svg viewBox="0 0 760 198" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="EER Four Combinations: Total/Partial and Disjoint/Overlap">
  <g font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', sans-serif">
    <!-- Panel 1: Total + Disjoint -->
    <rect x="6" y="6" width="178" height="186" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.4"/>
    <text x="95" y="24" text-anchor="middle" font-size="11.5" font-weight="800" fill="#991b1b">Total + Disjoint (双线+d)</text>
    <rect x="40" y="34" width="110" height="26" rx="4" fill="#eef2ff" stroke="#4f46e5" stroke-width="1.7"/>
    <text x="95" y="51" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">SUPERTYPE</text>
    <line x1="92" y1="60" x2="92" y2="82" stroke="#991b1b" stroke-width="2.2"/>
    <line x1="98" y1="60" x2="98" y2="82" stroke="#991b1b" stroke-width="2.2"/>
    <circle cx="95" cy="94" r="12" fill="#ffffff" stroke="#1e293b" stroke-width="2"/>
    <text x="95" y="99" text-anchor="middle" font-size="13" font-weight="800" fill="#991b1b">d</text>
    <line x1="85" y1="103" x2="48" y2="126" stroke="#334155" stroke-width="1.8"/>
    <line x1="105" y1="103" x2="142" y2="126" stroke="#334155" stroke-width="1.8"/>
    <rect x="14" y="126" width="68" height="26" rx="4" fill="#ffffff" stroke="#475569" stroke-width="1.5"/>
    <text x="48" y="143" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e293b">Sub A</text>
    <rect x="108" y="126" width="68" height="26" rx="4" fill="#ffffff" stroke="#475569" stroke-width="1.5"/>
    <text x="142" y="143" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e293b">Sub B</text>
    <text x="95" y="170" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e293b">必须选其一，不能兼得</text>
    <text x="95" y="184" text-anchor="middle" font-size="9.5" fill="#64748b">例：临床事件=住院或门诊</text>

    <!-- Panel 2: Partial + Disjoint -->
    <rect x="196" y="6" width="178" height="186" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.4"/>
    <text x="285" y="24" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1d4ed8">Partial + Disjoint (单线+d)</text>
    <rect x="230" y="34" width="110" height="26" rx="4" fill="#eef2ff" stroke="#4f46e5" stroke-width="1.7"/>
    <text x="285" y="51" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">SUPERTYPE</text>
    <line x1="285" y1="60" x2="285" y2="82" stroke="#1d4ed8" stroke-width="2.2"/>
    <circle cx="285" cy="94" r="12" fill="#ffffff" stroke="#1e293b" stroke-width="2"/>
    <text x="285" y="99" text-anchor="middle" font-size="13" font-weight="800" fill="#1d4ed8">d</text>
    <line x1="275" y1="103" x2="238" y2="126" stroke="#334155" stroke-width="1.8"/>
    <line x1="295" y1="103" x2="332" y2="126" stroke="#334155" stroke-width="1.8"/>
    <rect x="204" y="126" width="68" height="26" rx="4" fill="#ffffff" stroke="#475569" stroke-width="1.5"/>
    <text x="238" y="143" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e293b">Sub A</text>
    <rect x="298" y="126" width="68" height="26" rx="4" fill="#ffffff" stroke="#475569" stroke-width="1.5"/>
    <text x="332" y="143" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e293b">Sub B</text>
    <text x="285" y="170" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e293b">可都不选，至多选一个</text>
    <text x="285" y="184" text-anchor="middle" font-size="9.5" fill="#64748b">例：车辆=轿车/卡车/其他</text>

    <!-- Panel 3: Total + Overlap -->
    <rect x="386" y="6" width="178" height="186" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.4"/>
    <text x="475" y="24" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0f766e">Total + Overlap (双线+o)</text>
    <rect x="420" y="34" width="110" height="26" rx="4" fill="#eef2ff" stroke="#4f46e5" stroke-width="1.7"/>
    <text x="475" y="51" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">SUPERTYPE</text>
    <line x1="472" y1="60" x2="472" y2="82" stroke="#0f766e" stroke-width="2.2"/>
    <line x1="478" y1="60" x2="478" y2="82" stroke="#0f766e" stroke-width="2.2"/>
    <circle cx="475" cy="94" r="12" fill="#ffffff" stroke="#1e293b" stroke-width="2"/>
    <text x="475" y="99" text-anchor="middle" font-size="13" font-weight="800" fill="#0f766e">o</text>
    <line x1="465" y1="103" x2="428" y2="126" stroke="#334155" stroke-width="1.8"/>
    <line x1="485" y1="103" x2="522" y2="126" stroke="#334155" stroke-width="1.8"/>
    <rect x="394" y="126" width="68" height="26" rx="4" fill="#ffffff" stroke="#475569" stroke-width="1.5"/>
    <text x="428" y="143" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e293b">Sub A</text>
    <rect x="488" y="126" width="68" height="26" rx="4" fill="#ffffff" stroke="#475569" stroke-width="1.5"/>
    <text x="522" y="143" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e293b">Sub B</text>
    <text x="475" y="170" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e293b">必属至少一，可兼属多类</text>
    <text x="475" y="184" text-anchor="middle" font-size="9.5" fill="#64748b">例：零件=自制/外购/两者</text>

    <!-- Panel 4: Partial + Overlap -->
    <rect x="576" y="6" width="178" height="186" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.4"/>
    <text x="665" y="24" text-anchor="middle" font-size="11.5" font-weight="800" fill="#7c3aed">Partial + Overlap (单线+o)</text>
    <rect x="610" y="34" width="110" height="26" rx="4" fill="#eef2ff" stroke="#4f46e5" stroke-width="1.7"/>
    <text x="665" y="51" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">SUPERTYPE</text>
    <line x1="665" y1="60" x2="665" y2="82" stroke="#7c3aed" stroke-width="2.2"/>
    <circle cx="665" cy="94" r="12" fill="#ffffff" stroke="#1e293b" stroke-width="2"/>
    <text x="665" y="99" text-anchor="middle" font-size="13" font-weight="800" fill="#7c3aed">o</text>
    <line x1="655" y1="103" x2="618" y2="126" stroke="#334155" stroke-width="1.8"/>
    <line x1="675" y1="103" x2="712" y2="126" stroke="#334155" stroke-width="1.8"/>
    <rect x="584" y="126" width="68" height="26" rx="4" fill="#ffffff" stroke="#475569" stroke-width="1.5"/>
    <text x="618" y="143" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e293b">Sub A</text>
    <rect x="678" y="126" width="68" height="26" rx="4" fill="#ffffff" stroke="#475569" stroke-width="1.5"/>
    <text x="712" y="143" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e293b">Sub B</text>
    <text x="665" y="170" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e293b">可都不选，也可同时多选</text>
    <text x="665" y="184" text-anchor="middle" font-size="9.5" fill="#64748b">例：人=教工/学生/职员</text>
  </g>
</svg>""",
}

INLINE_RULE_ICONS = {
    "R1": '<svg class="svg-icon" viewBox="0 0 132 28" width="132" height="28" xmlns="http://www.w3.org/2000/svg"><rect x="4" y="4" width="54" height="20" rx="3" fill="#eef2ff" stroke="#4f46e5" stroke-width="1.5"/><text x="31" y="18" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1e293b">ENTITY</text><line x1="58" y1="14" x2="76" y2="14" stroke="#475569" stroke-width="1.5" stroke-dasharray="2 2"/><ellipse cx="102" cy="14" rx="25" ry="9" fill="#fff" stroke="#64748b" stroke-width="1.3"/><text x="102" y="17" text-anchor="middle" font-size="8.5" fill="#334155">multi{}</text></svg>',
    "R2": '<svg class="svg-icon" viewBox="0 0 132 28" width="132" height="28" xmlns="http://www.w3.org/2000/svg"><rect x="4" y="4" width="34" height="20" rx="3" fill="#eef2ff" stroke="#4f46e5" stroke-width="1.5"/><text x="21" y="17" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1e293b">1</text><line x1="38" y1="14" x2="90" y2="14" stroke="#334155" stroke-width="1.7"/><line x1="45" y1="8" x2="45" y2="20" stroke="#991b1b" stroke-width="1.7"/><line x1="77" y1="8" x2="77" y2="20" stroke="#0f766e" stroke-width="1.7"/><line x1="81" y1="14" x2="90" y2="8" stroke="#0f766e" stroke-width="1.7"/><line x1="81" y1="14" x2="90" y2="20" stroke="#0f766e" stroke-width="1.7"/><rect x="90" y="4" width="38" height="20" rx="3" fill="#ecfdf5" stroke="#0f766e" stroke-width="1.6"/><text x="109" y="17" text-anchor="middle" font-size="8.5" font-weight="700" fill="#0f766e">M(FK)</text></svg>',
    "R3": '<svg class="svg-icon" viewBox="0 0 132 28" width="132" height="28" xmlns="http://www.w3.org/2000/svg"><rect x="4" y="4" width="32" height="20" rx="3" fill="#eef2ff" stroke="#4f46e5" stroke-width="1.5"/><text x="20" y="17" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1e293b">M</text><line x1="36" y1="14" x2="96" y2="14" stroke="#334155" stroke-width="1.7"/><line x1="45" y1="14" x2="36" y2="8" stroke="#991b1b" stroke-width="1.7"/><line x1="45" y1="14" x2="36" y2="20" stroke="#991b1b" stroke-width="1.7"/><line x1="87" y1="14" x2="96" y2="8" stroke="#991b1b" stroke-width="1.7"/><line x1="87" y1="14" x2="96" y2="20" stroke="#991b1b" stroke-width="1.7"/><rect x="53" y="6" width="26" height="16" rx="2" fill="#fef3c7" stroke="#b45309" stroke-width="1.3"/><text x="66" y="17" text-anchor="middle" font-size="8" font-weight="700" fill="#92400e">桥</text><rect x="96" y="4" width="32" height="20" rx="3" fill="#eef2ff" stroke="#4f46e5" stroke-width="1.5"/><text x="112" y="17" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1e293b">N</text></svg>',
    "R4": '<svg class="svg-icon" viewBox="0 0 132 28" width="132" height="28" xmlns="http://www.w3.org/2000/svg"><rect x="4" y="4" width="34" height="20" rx="3" fill="#f8fafc" stroke="#64748b" stroke-width="1.5"/><text x="21" y="17" text-anchor="middle" font-size="8.5" font-weight="700" fill="#475569">0..1</text><line x1="38" y1="14" x2="90" y2="14" stroke="#334155" stroke-width="1.7"/><line x1="44" y1="8" x2="44" y2="20" stroke="#1d4ed8" stroke-width="1.6"/><circle cx="53" cy="14" r="3.5" fill="#fff" stroke="#1d4ed8" stroke-width="1.5"/><line x1="79" y1="8" x2="79" y2="20" stroke="#991b1b" stroke-width="1.7"/><line x1="84" y1="8" x2="84" y2="20" stroke="#991b1b" stroke-width="1.7"/><rect x="90" y="4" width="38" height="20" rx="3" fill="#fef2f2" stroke="#991b1b" stroke-width="1.6"/><text x="109" y="17" text-anchor="middle" font-size="8" font-weight="700" fill="#991b1b">1..1(FK)</text></svg>',
    "R5": '<svg class="svg-icon" viewBox="0 0 132 28" width="132" height="28" xmlns="http://www.w3.org/2000/svg"><rect x="4" y="4" width="40" height="20" rx="3" fill="#eef2ff" stroke="#4f46e5" stroke-width="1.5"/><text x="24" y="17" text-anchor="middle" font-size="8.5" font-weight="700" fill="#1e293b">Owner</text><line x1="44" y1="14" x2="80" y2="14" stroke="#334155" stroke-width="1.7"/><line x1="50" y1="8" x2="50" y2="20" stroke="#991b1b" stroke-width="1.6"/><line x1="72" y1="14" x2="80" y2="8" stroke="#d97706" stroke-width="1.6"/><line x1="72" y1="14" x2="80" y2="20" stroke="#d97706" stroke-width="1.6"/><rect x="80" y="3" width="48" height="22" rx="3" fill="#fffbeb" stroke="#d97706" stroke-width="1.6"/><rect x="83" y="6" width="42" height="16" rx="1.5" fill="none" stroke="#d97706" stroke-width="1.1"/><text x="104" y="17" text-anchor="middle" font-size="8.5" font-weight="700" fill="#92400e">Weak</text></svg>',
    "R6": '<svg class="svg-icon" viewBox="0 0 132 28" width="132" height="28" xmlns="http://www.w3.org/2000/svg"><rect x="8" y="4" width="52" height="20" rx="3" fill="#eef2ff" stroke="#4f46e5" stroke-width="1.5"/><text x="34" y="17" text-anchor="middle" font-size="8.5" font-weight="700" fill="#1e293b">ENTITY</text><polyline points="60,9 92,9 92,19 60,19" fill="none" stroke="#1d4ed8" stroke-width="1.7"/><line x1="68" y1="19" x2="60" y2="15" stroke="#b45309" stroke-width="1.6"/><line x1="68" y1="19" x2="60" y2="23" stroke="#b45309" stroke-width="1.6"/><text x="98" y="17" font-size="8.5" font-weight="700" fill="#475569">自反</text></svg>',
    "R7": '<svg class="svg-icon" viewBox="0 0 132 28" width="132" height="28" xmlns="http://www.w3.org/2000/svg"><rect x="4" y="5" width="22" height="18" rx="2" fill="#eef2ff" stroke="#4f46e5" stroke-width="1.4"/><text x="15" y="17" text-anchor="middle" font-size="8.5" font-weight="700">A</text><rect x="55" y="5" width="22" height="18" rx="2" fill="#fef3c7" stroke="#b45309" stroke-width="1.5"/><text x="66" y="17" text-anchor="middle" font-size="8" font-weight="700" fill="#92400e">3桥</text><rect x="106" y="5" width="22" height="18" rx="2" fill="#eef2ff" stroke="#4f46e5" stroke-width="1.4"/><text x="117" y="17" text-anchor="middle" font-size="8.5" font-weight="700">B</text><line x1="26" y1="14" x2="55" y2="14" stroke="#334155" stroke-width="1.5"/><line x1="77" y1="14" x2="106" y2="14" stroke="#334155" stroke-width="1.5"/><text x="41" y="11" text-anchor="middle" font-size="7.5" fill="#64748b">+C</text></svg>',
    "R8": '<svg class="svg-icon" viewBox="0 0 132 28" width="132" height="28" xmlns="http://www.w3.org/2000/svg"><rect x="4" y="4" width="40" height="20" rx="3" fill="#eef2ff" stroke="#4f46e5" stroke-width="1.5"/><text x="24" y="17" text-anchor="middle" font-size="8" font-weight="700">Super</text><line x1="44" y1="14" x2="60" y2="14" stroke="#334155" stroke-width="1.6"/><circle cx="67" cy="14" r="7" fill="#fff" stroke="#1e293b" stroke-width="1.5"/><text x="67" y="17" text-anchor="middle" font-size="8.5" font-weight="800" fill="#991b1b">d/o</text><line x1="74" y1="14" x2="88" y2="8" stroke="#334155" stroke-width="1.4"/><line x1="74" y1="14" x2="88" y2="20" stroke="#334155" stroke-width="1.4"/><rect x="88" y="2" width="38" height="11" rx="2" fill="#fff" stroke="#475569" stroke-width="1.2"/><text x="107" y="10" text-anchor="middle" font-size="7" font-weight="700">Sub1</text><rect x="88" y="15" width="38" height="11" rx="2" fill="#fff" stroke="#475569" stroke-width="1.2"/><text x="107" y="23" text-anchor="middle" font-size="7" font-weight="700">Sub2</text></svg>',
}


def format_inline(text):
    # Preserve explicit <u>...</u> and <br/> tags safely by tokenization
    tokens = []

    def stash(m):
        tokens.append(m.group(0))
        return f"@@TOK{len(tokens)-1}@@"

    # Extract code spans first (preserving explicit <u>...</u> inside code for PK display)
    def stash_code(m):
        inner = html.escape(m.group(1)).replace("&lt;u&gt;", "<u>").replace("&lt;/u&gt;", "</u>")
        code_html = f"<code>{inner}</code>"
        tokens.append(code_html)
        return f"@@TOK{len(tokens)-1}@@"

    text = re.sub(r"`([^`]+)`", stash_code, text)
    text = clean_math_inline(text)
    # Extract math-span tags so html.escape doesn't touch them
    text = re.sub(r'<span class="math-span">.*?</span>', stash, text)
    # Preserve explicit <u>...</u>, <br/>, and <!-- ICON:RX --> tags safely by tokenization
    def stash_icon(m):
        name = m.group(1)
        if name in INLINE_RULE_ICONS:
            tokens.append(INLINE_RULE_ICONS[name])
            return f"@@TOK{len(tokens)-1}@@"
        return ""

    text = re.sub(r"<!--\s*ICON:(R\d+)\s*-->", stash_icon, text)
    text = re.sub(r"</?u>", stash, text)
    def stash_br(m):
        tokens.append("<br/>")
        return f"@@TOK{len(tokens)-1}@@"

    text = re.sub(r"<br\s*/?>", stash_br, text)

    # Markdown links [label](href) — support balanced parens like Exam_Review (1).pptx
    def stash_link(m):
        label = html.escape(m.group(1))
        href = m.group(2)
        if href.startswith("file:///"):
            tokens.append(f"<code>{label}</code>")
        else:
            tokens.append(f'<a href="{html.escape(href)}">{label}</a>')
        return f"@@TOK{len(tokens)-1}@@"

    text = re.sub(r"\[([^\]]+)\]\(([^()\s]*(?:\([^()]*\)[^()\s]*)*)\)", stash_link, text)

    # Escape remaining HTML
    text = html.escape(text)

    # Bold, Italic & Exam Highlight
    text = re.sub(r"\*\*([^*]+)\*\*", r"<strong>\1</strong>", text)
    text = re.sub(r"\*([^*]+)\*", r"<em>\1</em>", text)
    text = re.sub(r"==([^\n]+?)==", r'<mark class="hl-exam">\1</mark>', text)

    # Restore tokens
    for i in range(len(tokens) - 1, -1, -1):
        text = text.replace(f"@@TOK{i}@@", tokens[i])
    return text


def split_md_table_row(line):
    s = line.strip()
    if s.startswith("|"):
        s = s[1:]
    if s.endswith("|") and not s.endswith("\\|"):
        s = s[:-1]
    cells = []
    cur = []
    in_code = False
    i = 0
    while i < len(s):
        ch = s[i]
        if ch == "\\" and i + 1 < len(s) and s[i + 1] == "|":
            cur.append("|")
            i += 2
            continue
        if ch == "`":
            in_code = not in_code
            cur.append(ch)
        elif ch == "|" and not in_code:
            cells.append("".join(cur).strip())
            cur = []
        else:
            cur.append(ch)
        i += 1
    cells.append("".join(cur).strip())
    return cells


def md_to_html(md_text):
    lines = md_text.splitlines()
    out = []
    i = 0
    n = len(lines)

    while i < n:
        line = lines[i]
        stripped = line.strip()

        if not stripped:
            i += 1
            continue

        # Standalone SVG diagram block: <!-- SVG:NAME -->
        svg_m = re.match(r"^<!--\s*SVG:([A-Z0-9_]+)\s*-->$", stripped)
        if svg_m:
            name = svg_m.group(1)
            if name in SVG_DIAGRAMS:
                out.append(f'<figure class="svg-figure">{SVG_DIAGRAMS[name]}</figure>')
            i += 1
            continue

        # Horizontal rule
        if stripped == "---":
            out.append("<hr/>")
            i += 1
            continue

        # Fenced code block
        if stripped.startswith("```"):
            lang = stripped[3:].strip()
            code_lines = []
            i += 1
            while i < n and not lines[i].strip().startswith("```"):
                code_lines.append(lines[i])
                i += 1
            i += 1
            out.append(f'<pre class="code-block"><code class="lang-{html.escape(lang)}">{html.escape(chr(10).join(code_lines))}</code></pre>')
            continue

        # Headings
        hm = re.match(r"^(#{1,4})\s+(.*)$", line)
        if hm:
            level = len(hm.group(1))
            title = hm.group(2).strip()
            hid = slugify_heading(title)
            if level == 1:
                out.append(f'<h1 id="{hid}">{format_inline(title)}</h1>')
            elif level == 2:
                cls = ' class="module-h2"' if title.startswith("Module ") else ""
                out.append(f'<h2 id="{hid}"{cls}>{format_inline(title)}</h2>')
            elif level == 3:
                out.append(f'<h3 id="{hid}">{format_inline(title)}</h3>')
            else:
                out.append(f'<h4 id="{hid}">{format_inline(title)}</h4>')
            i += 1
            continue

        # Table
        if stripped.startswith("|") and i + 1 < n and re.match(r"^\|\s*:?-{2,}", lines[i + 1].strip()):
            headers = split_md_table_row(stripped)
            i += 2
            rows = []
            while i < n and lines[i].strip().startswith("|"):
                cols = split_md_table_row(lines[i])
                rows.append(cols)
                i += 1
            is_glossary = (
                len(headers) >= 1 and headers[0].strip().lower() == "english term"
            )
            wrap_cls = "table-wrap glossary-wrap" if is_glossary else "table-wrap"
            tbl = [f'<div class="{wrap_cls}"><table><thead><tr>']
            for h in headers:
                tbl.append(f"<th>{format_inline(h)}</th>")
            tbl.append("</tr></thead><tbody>")
            for r in rows:
                tbl.append("<tr>")
                for idx in range(len(headers)):
                    val = r[idx] if idx < len(r) else ""
                    tbl.append(f"<td>{format_inline(val)}</td>")
                tbl.append("</tr>")
            tbl.append("</tbody></table></div>")
            out.append("".join(tbl))
            continue

        # Blockquote
        if stripped.startswith(">"):
            q_lines = []
            while i < n and lines[i].strip().startswith(">"):
                q_lines.append(re.sub(r"^>\s?", "", lines[i].strip()))
                i += 1
            non_empty_ql = [ql for ql in q_lines if ql != ""]
            inner = "<br/>".join(format_inline(ql) for ql in non_empty_ql)
            first_plain = non_empty_ql[0].lstrip() if non_empty_ql else ""
            is_hot = first_plain.startswith("🔥") or first_plain.startswith("📌")
            cls = "callout callout-hot" if is_hot else "callout"
            out.append(f'<blockquote class="{cls}">{inner}</blockquote>')
            continue

        # Unordered list
        if re.match(r"^\s*[-*]\s+", line):
            items = []
            while i < n and (re.match(r"^\s*[-*]\s+", lines[i]) or re.match(r"^\s{2,}\S", lines[i])):
                if re.match(r"^\s*[-*]\s+", lines[i]):
                    content = re.sub(r"^\s*[-*]\s+", "", lines[i])
                    is_nested = lines[i].startswith("  ")
                    items.append((is_nested, [content]))
                else:
                    if items:
                        extra = re.sub(r"^\s*>\s?", "", lines[i].strip())
                        if extra:
                            items[-1][1].append(extra)
                i += 1
            ul = ["<ul>"]
            for is_nested, parts in items:
                cls = ' class="nested-li"' if is_nested else ""
                ul.append(f"<li{cls}>" + "<br/>".join(format_inline(p) for p in parts) + "</li>")
            ul.append("</ul>")
            out.append("".join(ul))
            continue

        # Ordered list (allow single blank line between numbered items, and nest sub-bullets in <ul>)
        if re.match(r"^\s*\d+\.\s+", line):
            items = []
            while i < n:
                cur = lines[i]
                if re.match(r"^\s*\d+\.\s+", cur):
                    items.append({"text": re.sub(r"^\s*\d+\.\s+", "", cur), "subs": []})
                    i += 1
                elif re.match(r"^\s*[-*]\s+", cur):
                    if items:
                        items[-1]["subs"].append(re.sub(r"^\s*[-*]\s+", "", cur))
                    i += 1
                elif re.match(r"^\s{2,}\S", cur):
                    if items:
                        extra = re.sub(r"^\s*>\s?", "", cur.strip())
                        if items[-1]["subs"]:
                            items[-1]["subs"][-1] += " " + extra
                        else:
                            items[-1]["text"] += "<br/>" + extra
                    i += 1
                elif not cur.strip() and i + 1 < n and re.match(r"^\s*\d+\.\s+", lines[i + 1]):
                    i += 1
                else:
                    break
            ol = ["<ol>"]
            for it in items:
                li_html = format_inline(it["text"])
                if it["subs"]:
                    li_html += "<ul>" + "".join(f"<li>{format_inline(s)}</li>" for s in it["subs"]) + "</ul>"
                ol.append(f"<li>{li_html}</li>")
            ol.append("</ol>")
            out.append("".join(ol))
            continue

        # Paragraph
        p_lines = [stripped]
        i += 1
        while i < n:
            nxt = lines[i].strip()
            if (
                not nxt
                or nxt == "---"
                or nxt.startswith("#")
                or nxt.startswith(">")
                or nxt.startswith("```")
                or nxt.startswith("|")
                or re.match(r"^\s*[-*]\s+", lines[i])
                or re.match(r"^\s*\d+\.\s+", lines[i])
            ):
                break
            p_lines.append(nxt)
            i += 1
        out.append("<p>" + "<br/>".join(format_inline(pl) for pl in p_lines) + "</p>")

    return "\n".join(out)


HTML_TEMPLATE = """<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>CDS522 商业数据管理 · 期末开卷终极速查宝典（A4打印版 __VERSION__）</title>
  <style>
    @page {
      size: A4;
      margin: 7mm 8mm;
    }

    :root {
      --ink: #1e293b;
      --muted: #475569;
      --crimson: #991b1b;
      --crimson-bg: #fef2f2;
      --blue: #1d4ed8;
      --blue-bg: #eff6ff;
      --gold: #92400e;
      --gold-bg: #fffbeb;
      --border: #cbd5e1;
      --surface: #f8fafc;
    }

    * { box-sizing: border-box; }

    body {
      margin: 0;
      padding: 0;
      background: #eceae4;
      color: var(--ink);
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif;
      font-size: 13.5px;
      line-height: 1.52;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }

    body.compact {
      font-size: 11.8px;
      line-height: 1.42;
    }

    .toolbar {
      position: sticky;
      top: 0;
      z-index: 20;
      background: #1e293b;
      color: #fff;
      padding: 10px 20px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      flex-wrap: wrap;
      box-shadow: 0 2px 10px rgba(0,0,0,0.18);
    }

    .toolbar-left {
      display: flex;
      align-items: center;
      gap: 10px;
      flex-wrap: wrap;
    }

    .toolbar-title {
      font-weight: 700;
      font-size: 14px;
    }

    .toolbar-meta {
      font-size: 12px;
      font-weight: 600;
      color: #fde68a;
      background: rgba(255,255,255,0.12);
      border: 1px solid rgba(253,230,138,0.35);
      padding: 3px 9px;
      border-radius: 999px;
      white-space: nowrap;
    }

    .toolbar-actions {
      display: flex;
      align-items: center;
      gap: 8px;
      flex-wrap: wrap;
    }

    .tbtn {
      border: 1px solid rgba(255,255,255,0.28);
      background: rgba(255,255,255,0.12);
      color: #fff;
      padding: 6px 12px;
      border-radius: 6px;
      font-size: 12.5px;
      font-weight: 600;
      cursor: pointer;
    }

    .tbtn:hover { background: rgba(255,255,255,0.22); }

    .tbtn-primary {
      background: #dc2626;
      border-color: #dc2626;
    }

    .tbtn-primary:hover { background: #b91c1c; }

    .tselect {
      padding: 6px 10px;
      border-radius: 6px;
      border: 1px solid rgba(255,255,255,0.3);
      background: #0f172a;
      color: #fff;
      font-size: 12.5px;
    }

    .page-sheet {
      max-width: 210mm;
      margin: 18px auto 40px;
      background: #fff;
      padding: 16mm 16mm;
      box-shadow: 0 8px 28px rgba(15, 23, 42, 0.12);
      border-radius: 4px;
    }

    h1 {
      margin: 0 0 10px;
      font-size: 21px;
      color: var(--crimson);
      border-bottom: 3px solid var(--crimson);
      padding-bottom: 6px;
    }

    h2, h3, h4 {
      scroll-margin-top: 64px;
    }

    h2 {
      margin: 18px 0 8px;
      font-size: 16px;
      color: #fff;
      background: var(--crimson);
      padding: 6px 12px;
      border-radius: 5px;
      break-after: avoid;
      page-break-after: avoid;
    }

    h3 {
      margin: 13px 0 6px;
      font-size: 14px;
      color: var(--crimson);
      border-left: 4px solid var(--crimson);
      padding-left: 8px;
      break-after: avoid;
      page-break-after: avoid;
    }

    h4 {
      margin: 10px 0 5px;
      font-size: 13px;
      color: var(--blue);
      break-after: avoid;
      page-break-after: avoid;
    }

    p { margin: 5px 0 8px; }

    hr {
      border: none;
      border-top: 1px dashed var(--border);
      margin: 12px 0;
    }

    a {
      color: var(--blue);
      text-decoration: none;
    }

    a:hover { text-decoration: underline; }

    code {
      font-family: "Cascadia Code", Consolas, monospace;
      font-size: 0.9em;
      background: #f1f5f9;
      border: 1px solid #e2e8f0;
      padding: 1px 4px;
      border-radius: 3px;
      color: #0f172a;
    }

    .math-span {
      font-family: "Cambria Math", "Times New Roman", Georgia, serif;
      font-weight: 600;
      color: #0f172a;
      background: #f8fafc;
      padding: 0 3px;
      border-radius: 3px;
    }

    .code-block {
      background: #0f172a;
      color: #f8fafc;
      padding: 9px 12px;
      border-radius: 5px;
      font-family: "Cascadia Code", Consolas, monospace;
      font-size: 11.5px;
      line-height: 1.45;
      white-space: pre-wrap;
      margin: 6px 0 10px;
      break-inside: avoid;
      page-break-inside: avoid;
    }

    .code-block code {
      background: transparent;
      border: none;
      color: inherit;
      padding: 0;
    }

    .callout {
      margin: 6px 0 10px;
      padding: 8px 12px;
      background: var(--gold-bg);
      border: 1px solid #fde68a;
      border-left: 4px solid #d97706;
      border-radius: 4px;
      break-inside: avoid;
      page-break-inside: avoid;
    }

    .callout-hot {
      background: #fef2f2;
      border: 1.5px solid #fca5a5;
      border-left: 5px solid #dc2626;
      color: #1e293b;
    }

    mark.hl-exam {
      background: #fef08a;
      color: #7f1d1d;
      font-weight: 800;
      padding: 0 4px;
      border-radius: 3px;
      border-bottom: 2px solid #dc2626;
    }

    .svg-figure {
      margin: 8px 0 12px;
      padding: 6px;
      background: #ffffff;
      border: 1px solid var(--border);
      border-radius: 6px;
      break-inside: avoid;
      page-break-inside: avoid;
    }

    .svg-figure svg {
      display: block;
      width: 100%;
      height: auto;
    }

    .svg-icon {
      display: inline-block;
      vertical-align: middle;
      margin-top: 3px;
    }

    .table-wrap {
      overflow-x: auto;
      margin: 6px 0 10px;
    }

    table {
      width: 100%;
      border-collapse: collapse;
      font-size: 0.92em;
    }

    th, td {
      border: 1px solid var(--border);
      padding: 5px 7px;
      text-align: left;
      vertical-align: top;
    }

    th {
      background: #f1f5f9;
      font-weight: 700;
      color: #0f172a;
    }

    tr {
      break-inside: avoid;
      page-break-inside: avoid;
    }

    ul, ol {
      margin: 4px 0 8px;
      padding-left: 20px;
    }

    li { margin-bottom: 3px; }
    li.nested-li { margin-left: 16px; list-style-type: circle; }
    li.sub-bullet { margin-left: 16px; list-style-type: disc; }

    @media print {
      body {
        background: #fff;
        font-size: 8.5pt;
        line-height: 1.25;
      }
      body.compact {
        font-size: 7.8pt;
        line-height: 1.18;
      }
      body.loose {
        font-size: 9.8pt;
        line-height: 1.36;
      }
      .no-print {
        display: none !important;
      }
      .page-sheet {
        max-width: none;
        width: 100%;
        margin: 0;
        padding: 0;
        box-shadow: none;
        border-radius: 0;
      }
      h1 {
        font-size: 13.5pt;
        margin: 0 0 5px;
        padding-bottom: 3px;
        border-bottom-width: 2px;
      }
      h2, h3, h4 {
        break-after: avoid;
        page-break-after: avoid;
      }
      h2 {
        font-size: 10.5pt;
        margin: 9px 0 4px;
        padding: 3.5px 8px;
      }
      h3 {
        font-size: 9.3pt;
        margin: 7px 0 3px;
        padding-left: 6px;
        border-left-width: 3px;
      }
      h4 {
        font-size: 8.7pt;
        margin: 5px 0 2px;
      }
      p { margin: 2px 0 4px; }
      hr { margin: 6px 0; }
      ul, ol {
        margin: 2px 0 4px;
        padding-left: 16px;
      }
      li { margin-bottom: 1.5px; }
      .callout, .callout-hot {
        margin: 4px 0 6px;
        padding: 4px 8px;
        break-inside: auto;
        page-break-inside: auto;
      }
      .table-wrap { margin: 3px 0 6px; }
      table { font-size: 8.0pt; line-height: 1.2; }
      th, td { padding: 2.2px 4.5px; }
      .glossary-wrap table { font-size: 7.4pt; line-height: 1.15; }
      .glossary-wrap th, .glossary-wrap td { padding: 1.5px 3.5px; }
      .svg-figure {
        margin: 4px 0 6px;
        padding: 4px;
      }
      .svg-figure svg {
        max-height: 165px;
        width: auto;
        max-width: 100%;
        margin: 0 auto;
      }
      .code-block {
        background: #f8fafc !important;
        color: #0f172a !important;
        border: 1px solid #94a3b8;
        font-size: 7.6pt;
        line-height: 1.25;
        padding: 4px 7px;
        margin: 3px 0 5px;
      }
      code {
        font-size: 0.88em;
        padding: 0 3px;
      }
    }
  </style>
</head>
<body>
  <div class="toolbar no-print">
    <div class="toolbar-left">
      <span class="toolbar-title">📄 CDS522 开卷终极速查宝典 · A4 打印版</span>
      <span class="toolbar-meta">🏷️ __VERSION__ · 更新于 __UPDATED_AT__</span>
      <select class="tselect" id="jumpSelect" aria-label="快速跳转章节">
        <option value="">快速跳转章节...</option>
      </select>
    </div>
    <div class="toolbar-actions">
      <button class="tbtn" id="toggleCompactBtn">📐 切换宽松/极省纸打印</button>
      <button class="tbtn tbtn-primary" onclick="window.print()">🖨️ 一键打印 / 另存为 PDF（默认省纸排版）</button>
    </div>
  </div>

  <main class="page-sheet">
    __BODY__
  </main>

  <script>
    (function () {
      const sel = document.getElementById("jumpSelect");
      document.querySelectorAll("h2").forEach((h) => {
        const opt = document.createElement("option");
        opt.value = h.id;
        opt.textContent = h.textContent;
        sel.appendChild(opt);
      });
      sel.addEventListener("change", () => {
        if (!sel.value) return;
        const target = document.getElementById(sel.value);
        if (target) target.scrollIntoView({ behavior: "smooth" });
      });
      document.getElementById("toggleCompactBtn").addEventListener("click", () => {
        document.body.classList.toggle("compact");
      });
    })();
  </script>
</body>
</html>
"""


def sync_and_extract_meta(md_text, new_version=None, touch=False):
    now_str = datetime.now().strftime("%Y-%m-%d %H:%M")
    updated = False
    if new_version:
        md_text, n = re.subn(
            r"(>\s*\*\*版本与更新\*\*：`)([^`]+)(`)",
            rf"\g<1>{new_version}\g<3>",
            md_text,
            count=1,
        )
        if n:
            updated = True
    if touch:
        md_text, n = re.subn(
            r"(\*\*最后更新\*\*：`)([^`]+)(`)",
            rf"\g<1>{now_str}\g<3>",
            md_text,
            count=1,
        )
        if n:
            updated = True

    ver_m = re.search(r">\s*\*\*版本与更新\*\*：`([^`]+)`", md_text)
    upd_m = re.search(r"\*\*最后更新\*\*：`([^`]+)`", md_text)
    version = ver_m.group(1) if ver_m else (new_version or "v2.0")
    updated_at = upd_m.group(1) if upd_m else now_str
    return md_text, version, updated_at, updated


def main():
    parser = argparse.ArgumentParser(description="Build A4 HTML & Study Hub JS for CDS522 Open-Book Guide")
    parser.add_argument("--version", help="Update the guide version string (e.g. v2.1) in the Markdown source")
    parser.add_argument("--touch", action="store_true", help="Refresh the last-updated timestamp in the Markdown source")
    args = parser.parse_args()

    with open(MD_PATH, "r", encoding="utf-8") as f:
        md_text = f.read()

    md_text, version, updated_at, md_changed = sync_and_extract_meta(
        md_text, new_version=args.version, touch=args.touch
    )
    if md_changed:
        with open(MD_PATH, "w", encoding="utf-8") as f:
            f.write(md_text)

    body_html = md_to_html(md_text)
    full_html = (
        HTML_TEMPLATE.replace("__BODY__", body_html)
        .replace("__VERSION__", html.escape(version))
        .replace("__UPDATED_AT__", html.escape(updated_at))
    )
    with open(HTML_PATH, "w", encoding="utf-8") as f:
        f.write(full_html)
    with open(GUIDE_JS_PATH, "w", encoding="utf-8") as f:
        f.write("window.COURSE_DATA.openBookGuideMeta = ")
        json.dump({"version": version, "updatedAt": updated_at}, f, ensure_ascii=False)
        f.write(";\n")
        f.write("window.COURSE_DATA.openBookGuideHtml = ")
        json.dump(body_html, f, ensure_ascii=False)
        f.write(";\n")
    print(f"Guide version: {version} | Updated at: {updated_at}")
    print(f"Generated A4 Printable HTML: {HTML_PATH} ({len(full_html)} bytes)")
    print(f"Generated Study Hub Guide JS: {GUIDE_JS_PATH}")
    print("Leaked @@TOK:", "@@TOK" in full_html)
    print("Raw LaTeX \\to:", r"\to" in full_html)
    print("Leftover __VERSION__/__UPDATED_AT__:", ("__VERSION__" in full_html) or ("__UPDATED_AT__" in full_html))
    ids = set(re.findall(r'id="([^"]+)"', full_html))
    hrefs = re.findall(r'href="#([^"]+)"', full_html)
    missing = [h for h in hrefs if h not in ids]
    print("TOC hrefs:", len(hrefs), "Missing anchor targets:", missing)
    if missing:
        print("H2 ids:", sorted(x for x in ids if x.startswith("module")))


if __name__ == "__main__":
    main()
