from __future__ import annotations

import csv
import io

from stockcount.config import Settings


def load(settings: Settings) -> list[dict]:
    with open(settings.stock_file, newline="") as handle:
        rows = list(csv.DictReader(handle))
    for row in rows:
        row["on_hand"] = int(row["on_hand"])
    return rows


def low_stock(settings: Settings) -> list[dict]:
    rows = [r for r in load(settings) if r["on_hand"] <= settings.threshold]
    if settings.warehouse:
        rows = [r for r in rows if r["warehouse"] == settings.warehouse]
    return sorted(rows, key=lambda r: (r[settings.sort], r["sku"]))


def render(rows: list[dict], settings: Settings) -> str:
    if settings.format == "csv":
        out = io.StringIO()
        writer = csv.DictWriter(out, fieldnames=["warehouse", "bin", "sku", "name", "on_hand"], lineterminator="\n")
        writer.writeheader()
        writer.writerows(rows)
        return out.getvalue()
    lines = [f"{'WH':<4} {'BIN':<9} {'SKU':<10} {'ON HAND':>7}  NAME"]
    for r in rows:
        lines.append(f"{r['warehouse']:<4} {r['bin']:<9} {r['sku']:<10} {r['on_hand']:>7}  {r['name']}")
    lines.append(f"{len(rows)} item(s) at or below {settings.threshold}")
    return "\n".join(lines) + "\n"
