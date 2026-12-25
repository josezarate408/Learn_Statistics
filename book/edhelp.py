"""Edit helpers for the beginner rewrite: exact-anchor replace / insert-after, failing loudly."""
import sys
def ed(f, pairs):
    path = f'newpages/{f}.md'; p = open(path).read()
    for a, b in pairs:
        if p.count(a) != 1:
            sys.exit(f'ANCHOR {p.count(a)}x in {f}: {a[:70]!r}')
        p = p.replace(a, b, 1)
    open(path, 'w').write(p)
def after(f, pairs):
    ed(f, [(a, a + b) for a, b in pairs])
