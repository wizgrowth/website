#!/usr/bin/env python3
"""Temporarily puts 27 test articles into the blog, because the local CMS has no posts.

    python3 design-system/tools/blog-fixtures/blog-fixtures.py apply     # then open /blog/ and /blog/fixture-article-1/
    python3 design-system/tools/blog-fixtures/blog-fixtures.py restore   # always run this when you are done

`apply` backs up src/components/wg/blog-data.ts, copies fixtures.ts.txt to src/components/wg/fixtures.ts and makes
getPosts, getRecentPosts and getPost read it. `restore` puts the backup back (checking it is byte-identical) and
deletes fixtures.ts. NEVER commit with the fixtures applied. After `restore` (which deletes a file the dev server has
compiled), force a CSS rebuild or every page returns 500: add a comment line to src/app/(frontend)/global.css, wait a
few seconds, remove it again. See design-system/changelog.md ("Contact page redesigned").
"""
import hashlib, os, re, shutil, sys

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..', '..'))
DATA = os.path.join(ROOT, 'src/components/wg/blog-data.ts')
FIX = os.path.join(ROOT, 'src/components/wg/fixtures.ts')
HERE = os.path.dirname(__file__)
BACKUP = os.path.join(HERE, 'blog-data.ts.orig')  # git-ignored by name; delete after restore


def md5(path):
    return hashlib.md5(open(path, 'rb').read()).hexdigest()


def apply():
    if os.path.exists(BACKUP):
        sys.exit('A backup already exists: run `restore` first.')
    shutil.copy(DATA, BACKUP)
    shutil.copy(os.path.join(HERE, 'fixtures.ts.txt'), FIX)
    s = open(DATA).read()
    s = s.replace("import type { BlogInner, Media } from '@/payload-types';", "import type { BlogInner, Media } from '@/payload-types';\nimport { FIXTURE_POSTS } from './fixtures';", 1)

    def swap(name, new):
        nonlocal s
        a = s.index(f'export const {name} ')
        b = s.index('\nexport ', a + 1)
        s = s[:a] + new + '\n' + s[b:]

    swap('getPosts', "export const getPosts = cache(async (): Promise<BlogSummary[]> => FIXTURE_POSTS as BlogSummary[]);\n")
    swap('getRecentPosts', "export const getRecentPosts = cache(\n  async (excludeId: number, limit = 2): Promise<BlogSummary[]> =>\n    (FIXTURE_POSTS as BlogSummary[]).filter((p) => p.id !== excludeId).slice(0, limit),\n);\n")
    swap('getPost', "export const getPost = cache(async (slug: string): Promise<BlogInner | undefined> => FIXTURE_POSTS.find((p) => p.slug === slug) as BlogInner | undefined);\n")
    open(DATA, 'w').write(s)
    print('applied: 27 test articles (fixture-article-1 ... 27). Run `restore` when done.')


def restore():
    if not os.path.exists(BACKUP):
        sys.exit('No backup: nothing to restore.')
    shutil.copy(BACKUP, DATA)
    os.remove(BACKUP)
    if os.path.exists(FIX):
        os.remove(FIX)
    assert 'FIXTURE' not in open(DATA).read()
    print('restored blog-data.ts and removed fixtures.ts. Now force a CSS rebuild (see the docstring).')


if __name__ == '__main__':
    {'apply': apply, 'restore': restore}.get(sys.argv[1] if len(sys.argv) > 1 else '', lambda: sys.exit(__doc__))()
