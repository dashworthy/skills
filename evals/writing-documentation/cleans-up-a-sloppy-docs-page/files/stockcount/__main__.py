from __future__ import annotations

import argparse
import sys

from stockcount.config import Settings
from stockcount.report import low_stock, render


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(prog="stockcount")
    sub = parser.add_subparsers(dest="command", required=True)
    report = sub.add_parser("report", help="List items at or below the reorder threshold.")
    report.add_argument("--threshold", type=int, default=Settings.threshold)
    report.add_argument("--warehouse", default=Settings.warehouse)
    report.add_argument("--format", choices=["text", "csv"], default=Settings.format)
    args = parser.parse_args(argv)

    settings = Settings(threshold=args.threshold, warehouse=args.warehouse, format=args.format, color=False)
    sys.stdout.write(render(low_stock(settings), settings))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
