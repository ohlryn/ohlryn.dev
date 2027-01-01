# /// script
# dependencies = ["numpy", "pandas"]
# ///
import json
import sys
from pathlib import Path

import numpy as np
import pandas as pd

from holding import SOURCE, buying_power, outcomes

HERE = Path(__file__).parent
LAND = HERE.parents[2] / "assets" / "land.json"
COUNTED_YEARS = (1, 5, 10, 20)
LAND_MONTHS = np.r_[np.arange(12, 61, 6), np.arange(72, 361, 12)]


def yearly(growth, years):
    return growth ** (1 / years) - 1


def write(path, value):
    path.write_text(json.dumps(value, separators=(",", ":")) + "\n")


def lost_shares(power):
    return [
        {"years": years, "lost": f"{(outcomes(power, years) < 0).mean():.1%}".rstrip("%")}
        for years in COUNTED_YEARS
    ]


def ten_years_by_start(index, power):
    rate = yearly(outcomes(power, 10) + 1, 10)
    return [
        [index[i].year + (index[i].month - 1) / 12, round(float(rate[i]) * 100, 2)]
        for i in range(0, len(rate), 2)
    ]


def land(index, power):
    starts = range(0, len(power) - 12, 4)

    def per_mille(start, held):
        if start + held >= len(power):
            return None
        return round(1000 * yearly(power[start + held] / power[start], held / 12))

    return {
        "start": [index[i].strftime("%Y-%m") for i in starts],
        "hold": [round(held / 12, 3) for held in LAND_MONTHS],
        "v": [[per_mille(start, held) for start in starts] for held in LAND_MONTHS],
    }


def main(source, last_month):
    months = pd.read_csv(source, parse_dates=["Date"]).set_index("Date")
    months = months[months["Dividend"] > 0][:last_month]
    power = buying_power(months)
    write(HERE / "lost.json", lost_shares(power))
    write(HERE / "decade.json", ten_years_by_start(months.index, power))
    write(LAND, land(months.index, power))


if __name__ == "__main__":
    main(sys.argv[1] if len(sys.argv) > 1 else SOURCE, "2026-09")
