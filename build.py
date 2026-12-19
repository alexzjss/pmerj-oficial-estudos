#!/usr/bin/env python3
"""Compiles modular source files into a single 100% self-contained HTML file."""
import os
import sys

ROOT = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(ROOT, "src")
OUT = os.path.join(ROOT, "dist", "pmerj-cfo-estudos.html")

DATA_FILES = [
    "data/plan.js",
    "data/resources.js",
    "data/subjects_adm.js",
    "data/subjects_const.js",
    "data/subjects_penal.js",
    "data/subjects_cpp.js",
    "data/subjects_cpm.js",
    "data/subjects_dh.js",
    "data/leiseca_extra.js",
    "data/questions.js",
    "data/questions_2.js",
    "data/questions_3.js",
    "data/questions_4.js",
    "data/questions_5.js",
    "data/flashcards.js",
    "data/flashcards_extra.js",
    "data/discursiva.js",
]

def read_file(rel_path):
    full = os.path.join(SRC, rel_path)
    with open(full, "r", encoding="utf-8") as f:
        return f.read()

def main():
    template = read_file("template.html")
    css = read_file("styles.css")
    data_bundle = "\n\n".join(read_file(p) for p in DATA_FILES)
    app_js = read_file("app.js")

    html = (
        template
        .replace("/*__INLINE_CSS__*/", css)
        .replace("/*__INLINE_DATA__*/", data_bundle)
        .replace("/*__INLINE_APP__*/", app_js)
    )

    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    with open(OUT, "w", encoding="utf-8") as f:
        f.write(html)

    size_kb = os.path.getsize(OUT) / 1024
    print(f"Built single-file app successfully: {OUT} ({size_kb:.1f} KB)")

if __name__ == "__main__":
    main()
