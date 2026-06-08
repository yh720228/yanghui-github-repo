import os
import re
import html
import subprocess
from pathlib import Path

BASE_CSS = """
body { font-family: 'PingFang SC', 'Helvetica Neue', Arial, sans-serif; font-size: 14px; line-height: 1.7; color: #111; margin: 36px; }
h1 { font-size: 26px; margin: 24px 0 12px; }
h2 { font-size: 22px; margin: 22px 0 10px; }
h3 { font-size: 18px; margin: 18px 0 8px; }
h4 { font-size: 16px; margin: 16px 0 8px; }
p { margin: 8px 0; }
blockquote { border-left: 4px solid #ccc; padding-left: 12px; color: #444; margin: 12px 0; }
pre { background: #f5f5f5; padding: 12px; border-radius: 6px; white-space: pre-wrap; font-family: Menlo, Consolas, monospace; font-size: 12px; }
code { font-family: Menlo, Consolas, monospace; background: #f5f5f5; padding: 1px 4px; border-radius: 4px; }
ul, ol { margin: 8px 0 8px 24px; }
li { margin: 4px 0; }
table { border-collapse: collapse; width: 100%; margin: 12px 0; font-size: 12px; }
th, td { border: 1px solid #999; padding: 6px 8px; vertical-align: top; }
th { background: #efefef; }
hr { border: none; border-top: 1px solid #ccc; margin: 18px 0; }
a { color: #0b57d0; text-decoration: none; }
strong { font-weight: 700; }
em { font-style: italic; }
"""


def inline_format(text: str) -> str:
    text = html.escape(text)
    text = re.sub(r'`([^`]+)`', r'<code>\1</code>', text)
    text = re.sub(r'\*\*([^*]+)\*\*', r'<strong>\1</strong>', text)
    text = re.sub(r'(?<!\*)\*([^*]+)\*(?!\*)', r'<em>\1</em>', text)
    text = re.sub(r'\[([^\]]+)\]\(([^)]+)\)', r'<a href="\2">\1</a>', text)
    return text


def convert_table(lines):
    rows = []
    for line in lines:
        parts = [p.strip() for p in line.strip().strip('|').split('|')]
        rows.append(parts)
    if len(rows) < 2:
        return '<p>' + '<br/>'.join(inline_format(x) for x in lines) + '</p>'
    header = rows[0]
    body = [r for r in rows[2:]]
    out = ['<table>', '<thead><tr>']
    out += [f'<th>{inline_format(c)}</th>' for c in header]
    out += ['</tr></thead>', '<tbody>']
    for r in body:
        out.append('<tr>')
        for c in r:
            out.append(f'<td>{inline_format(c)}</td>')
        out.append('</tr>')
    out += ['</tbody></table>']
    return ''.join(out)


def md_to_html(md_text: str, title: str) -> str:
    lines = md_text.splitlines()
    out = [f'<html><head><meta charset="utf-8"><title>{html.escape(title)}</title><style>{BASE_CSS}</style></head><body>']
    i = 0
    in_code = False
    code_buf = []
    list_type = None
    table_buf = []

    def flush_list():
        nonlocal list_type
        if list_type:
            out.append(f'</{list_type}>')
            list_type = None

    def flush_table():
        nonlocal table_buf
        if table_buf:
            out.append(convert_table(table_buf))
            table_buf = []

    while i < len(lines):
        line = lines[i]
        stripped = line.strip()

        if stripped.startswith('```'):
            flush_list(); flush_table()
            if in_code:
                out.append('<pre>' + html.escape('\n'.join(code_buf)) + '</pre>')
                code_buf = []
                in_code = False
            else:
                in_code = True
            i += 1
            continue

        if in_code:
            code_buf.append(line)
            i += 1
            continue

        if stripped.startswith('|') and stripped.endswith('|') and '|' in stripped[1:-1]:
            flush_list()
            table_buf.append(line)
            i += 1
            continue
        else:
            flush_table()

        if not stripped:
            flush_list()
            out.append('')
            i += 1
            continue

        if re.fullmatch(r'-{3,}', stripped):
            flush_list()
            out.append('<hr/>')
            i += 1
            continue

        m = re.match(r'^(#{1,6})\s+(.*)$', stripped)
        if m:
            flush_list()
            level = len(m.group(1))
            out.append(f'<h{level}>{inline_format(m.group(2))}</h{level}>')
            i += 1
            continue

        if stripped.startswith('>'):
            flush_list()
            quote_lines = []
            while i < len(lines) and lines[i].strip().startswith('>'):
                quote_lines.append(lines[i].strip()[1:].strip())
                i += 1
            out.append('<blockquote>' + '<br/>'.join(inline_format(x) for x in quote_lines) + '</blockquote>')
            continue

        m = re.match(r'^\s*[-*]\s+(.*)$', line)
        if m:
            if list_type not in (None, 'ul'):
                flush_list()
            if list_type is None:
                list_type = 'ul'
                out.append('<ul>')
            out.append(f'<li>{inline_format(m.group(1))}</li>')
            i += 1
            continue

        m = re.match(r'^\s*\d+[.)]\s+(.*)$', line)
        if m:
            if list_type not in (None, 'ol'):
                flush_list()
            if list_type is None:
                list_type = 'ol'
                out.append('<ol>')
            out.append(f'<li>{inline_format(m.group(1))}</li>')
            i += 1
            continue

        flush_list()
        out.append(f'<p>{inline_format(stripped)}</p>')
        i += 1

    flush_list(); flush_table()
    if in_code:
        out.append('<pre>' + html.escape('\n'.join(code_buf)) + '</pre>')
    out.append('</body></html>')
    return '\n'.join(out)


def convert_one(md_path: Path, docx_path: Path):
    text = md_path.read_text(encoding='utf-8')
    html_text = md_to_html(text, md_path.stem)
    html_path = docx_path.with_suffix('.html')
    html_path.write_text(html_text, encoding='utf-8')
    subprocess.run([
        'textutil', '-convert', 'docx', str(html_path), '-output', str(docx_path)
    ], check=True)
    html_path.unlink(missing_ok=True)


if __name__ == '__main__':
    items = [
        ('/Users/yanghui/.accio/accounts/7083156762/agents/DID-F456DA-2B0D4C/project/政务AI小助手_2小时课程教案_v1.md', '/Users/yanghui/Desktop/政务AI小助手_2小时课程教案_v1.docx'),
        ('/Users/yanghui/.accio/accounts/7083156762/agents/DID-F456DA-2B0D4C/project/政务AI小助手_对外提交版简案_v1.md', '/Users/yanghui/Desktop/政务AI小助手_对外提交版简案_v1.docx'),
        ('/Users/yanghui/.accio/accounts/7083156762/agents/DID-F456DA-2B0D4C/project/政务AI小助手_讲师逐字稿与控场清单_v1.md', '/Users/yanghui/Desktop/政务AI小助手_讲师逐字稿与控场清单_v1.docx'),
    ]
    for src, dst in items:
        convert_one(Path(src), Path(dst))
        print(dst)
