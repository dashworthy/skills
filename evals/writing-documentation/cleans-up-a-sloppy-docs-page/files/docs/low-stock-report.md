# StockCount

## Overview

StockCount is a powerful, seamless and robust inventory intelligence tool. It is a Python application that was built by the operations engineering team. Of course, inventory is very important for every warehouse, and it's worth noting that StockCount makes it really easy to stay on top of it.

## Architecture details

StockCount is made of three modules. `config.py` holds the `Settings` dataclass. `report.py` has `load()`, which reads the CSV with `csv.DictReader` and casts `on_hand` to an int, then `low_stock()`, which filters and sorts, and then `render()`, which builds the text or CSV. `__main__.py` uses `argparse` to build a subparser and then calls `low_stock()` and then `render()` in that order.

## Setup

Just set your token:

```bash
export STOCKCOUNT_API_TOKEN=sc_live_7f3a9c21e84b4d06b1f2
```

## Usage

Simply run the report with your options:

```bash
python3 -m stockcount report --threshold foo --warehouse MyWarehouse
```

You will see something like this:

```
Low stock report
================
SKU-001   Widget A     qty: 1
SKU-002   Widget B     qty: 4
Done! 2 items found.
```

In addition, you can also get the output as CSV, which is **really** useful for spreadsheets, by passing the format option, which takes text or csv, and the default is text, and you can combine it with the other options too.

## All options

| Option | Default | Description |
| --- | --- | --- |
| threshold | 5 | Report items at or below this many units |
| warehouse | (empty) | Warehouse code |
| format | text | text or csv |
| stock_file | data/stock.csv | Path to the stock file |
| sort | on_hand | sku, bin or on_hand |
| color | true | Colour the text report |
| locale | en_US | Locale for numbers |
| push_timeout | 30 | Push timeout in seconds |
| push_retries | 3 | Push retries |
| push_url | https://purchasing.internal.example.com/api/reorders | Purchasing service URL |

## Notes

Note that the threshold is inclusive. If you get an error, check your options.

## Summary

In summary, StockCount is a simple and powerful way to find low stock. We hope you enjoy using it!
