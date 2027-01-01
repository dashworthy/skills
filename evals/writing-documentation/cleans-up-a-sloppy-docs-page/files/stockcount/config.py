"""Settings for stockcount. Every option can be set in stockcount.toml or on the command line."""
import os
from dataclasses import dataclass


@dataclass
class Settings:
    # Report items at or below this many units.
    threshold: int = 5
    # Warehouse code to report on. Empty means every warehouse.
    warehouse: str = ""
    # Output format: "text" or "csv".
    format: str = "text"
    # Path to the stock file.
    stock_file: str = "data/stock.csv"
    # Sort column for the report: "sku", "bin" or "on_hand".
    sort: str = "on_hand"
    # Colour the text report when writing to a terminal.
    color: bool = True
    # Locale for number formatting.
    locale: str = "en_US"
    # Seconds before a push to the purchasing service times out.
    push_timeout: int = 30
    # Retries for a failed push.
    push_retries: int = 3
    # Base URL of the purchasing service.
    push_url: str = "https://purchasing.internal.example.com/api/reorders"


def api_token() -> str:
    return os.environ.get("STOCKCOUNT_API_TOKEN", "")
