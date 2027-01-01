from stockcount.config import Settings
from stockcount.report import low_stock


def test_threshold_is_inclusive():
    skus = [(r["warehouse"], r["sku"]) for r in low_stock(Settings(threshold=5))]
    assert ("LDS", "WS-2210") in skus


def test_warehouse_filter():
    rows = low_stock(Settings(threshold=5, warehouse="MAN"))
    assert {r["warehouse"] for r in rows} == {"MAN"}
