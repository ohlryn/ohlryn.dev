# /// script
# dependencies = ["numpy", "pandas"]
# ///
import sys

import numpy as np
import pandas as pd

SOURCE = "https://raw.githubusercontent.com/datasets/s-and-p-500/main/data/data.csv"
YEARS = (1, 5, 10, 15, 20, 30)
CLUSTERS = ((1908, 1912), (1964, 1973), (1998, 2001))


def account_value(months):
    price, dividend = (months[name].to_numpy(float) for name in ("SP500", "Dividend"))
    return np.r_[1, np.cumprod((price[1:] + dividend[1:] / 12) / price[:-1])]


def buying_power(months):
    cpi = months["Consumer Price Index"].to_numpy(float)
    return account_value(months) / (cpi / cpi[0])


def outcomes(power, years):
    return power[12 * years :] / power[: -12 * years] - 1


def main(source, last_month):
    months = pd.read_csv(source, parse_dates=["Date"]).set_index("Date")
    months = months[months["Dividend"] > 0][:last_month]
    power = buying_power(months)
    print(f"{months.index[0]:%Y-%m} ~ {months.index[-1]:%Y-%m}")
    print(f"{'years':>5} {'starts':>7} {'lost':>6} {'share':>7} {'worst':>8} {'from':>8} {'median':>8}")
    for years in YEARS:
        result = outcomes(power, years)
        lost = int((result < 0).sum())
        worst = int(result.argmin())
        print(
            f"{years:>5} {len(result):>7,} {lost:>6} {lost / len(result):>7.1%} "
            f"{result[worst]:>+8.1%} {months.index[worst]:%Y-%m} {np.median(result):>+8.1%}"
        )
    print_ten_years(months)


def print_ten_years(months):
    real = outcomes(buying_power(months), 10)
    nominal = outcomes(account_value(months), 10)
    bought = months.index[: len(real)].year
    lost = real < 0
    print(f"\n10 years, median loss among losers: {np.median(real[lost]):.1%}")
    print(f"10 years, lost without inflation: {(nominal < 0).mean():.1%}")
    for first, last in CLUSTERS:
        within = lost & (bought >= first) & (bought <= last)
        print(f"bought {first}-{last}: {within.sum()} lost, {(within & (nominal > 0)).sum()} of them up in the account")


if __name__ == "__main__":
    main(sys.argv[1] if len(sys.argv) > 1 else SOURCE, "2026-09")
