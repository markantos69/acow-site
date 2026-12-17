"""gera a cópia do artifact do claude.ai, que já traz a própria casca HTML: python3 tools/artifact.py saida.html"""
import pathlib, re, sys
s = (pathlib.Path(__file__).parent.parent / 'index.html').read_text(encoding='utf-8')
for a in ['<!doctype html>\n', '<html lang="pt-BR">\n', '<head>\n', '<meta charset="utf-8">\n',
          '<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">\n',
          '</head>', '<body>\n', '</body>', '</html>']:
    assert s.count(a) == 1, a
    s = s.replace(a, '')
s, n = re.subn(r'<title>.*?</title>', '<title>ACOW Game Studio</title>', s, count=1)
assert n == 1
pathlib.Path(sys.argv[1]).write_text(s, encoding='utf-8')
