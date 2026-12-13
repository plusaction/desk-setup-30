#!/usr/bin/env python3
"""index.html·가이드의 생성 블록과 가격 표기를 data/*.js 에서 다시 만듭니다.

가격·상품·기준일을 고친 뒤에 실행하세요. 손으로 고치지 말고 이 스크립트를 돌립니다.

    python3 scripts/render_static.py           # 갱신
    python3 scripts/render_static.py --check    # 어긋나면 exit 1 (배포 전 검사용)
"""
import argparse
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
sys.path.insert(0, os.path.join(ROOT, "..", "_shared"))

import curation  # noqa: E402


def build(root=ROOT):
    """data/*.js 로 만든 index.html 문자열(파일은 쓰지 않음)."""
    return curation.build_index(root)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--check", action="store_true", help="data 와 다르면 exit 1")
    ap.add_argument("--root", default=ROOT)
    args = ap.parse_args()

    if args.check:
        expected = build(args.root)
        current = curation.read(args.root, "index.html")
        if expected == current:
            print("PASS  index.html 생성 블록·가격 표기가 data 와 일치합니다.")
            return 0
        print("FAIL  index.html 이 data 와 다릅니다. scripts/render_static.py 를 실행하세요.")
        return 1

    changed = curation.render(args.root, write=True)
    print("변경:", ", ".join(changed) if changed else "없음 (이미 최신)")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
