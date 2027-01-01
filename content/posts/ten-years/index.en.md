---
title: Hold for ten years and 11% still lost
slug: ten-years
date: 2027-01-01
featured: true
cover: dots
description: I counted every month you could have bought US stocks since 1871. After inflation, how long did you have to hold before the losses went away?
---
Hold stocks for the long run and you won't lose money, people say. They rarely say how long the long run is. So I counted.

Picture one person buying US stocks every month from January 1871, putting each dividend back in. If they sold after 1, 5, 10 or 20 years and the money bought less than what they started with, I marked it as a **loss**.

{{< dots >}}Each block of 100 dots is everyone who held that long. White dots lost. The 0.1% at 20 years is one person, too few to fill a dot.{{< /dots >}}

## Ten years was shorter than it sounds

After one year, three in ten had lost. After ten years it was 193 out of 1,749, or 11%. That is fewer, but not none. Half of those who lost were down more than 19%.

The worst ten years are not ancient history. They began in March 1999, a year before the dot-com bubble burst, and ended at the bottom of the financial crisis. Even with every dividend put back in, that buyer lost 45.7% after inflation.

## The losses came in clusters

Those 193 buyers are not scattered evenly. 178 of them bought in one of three stretches: 1908–1912, 1964–1973 and 1998–2001.

{{< decade >}}Each dot is one purchase held for ten years. Left to right is when it was bought; height is the return per year. White dots lost.{{< /decade >}}

So 11% does not mean that one purchase in ten goes wrong whenever you buy. In most periods nobody lost. In a few, almost everyone did for years on end. You only find out which one you were in afterwards.

## Losses that looked like gains

All 94 people who bought between 1964 and 1973 and lost were showing a profit in their accounts. The number went up, but prices went up faster, and the money bought less.

Run the same count without inflation and the ten-year loss rate is 2.9%, not 11%. If a chart tells you ten years is almost always enough, check whether inflation was taken out.

## By twenty years they were almost gone

| Held | Starts | Lost | Worst | Middle |
|---|---:|---:|---:|---:|
| 1 year | 1,857 | 30.4% | −58.1% | +8.8% |
| 5 years | 1,809 | 18.6% | −50.8% | +42.9% |
| 10 years | 1,749 | 11.0% | −45.7% | +97.3% |
| 15 years | 1,689 | 4.4% | −27.6% | +172.9% |
| 20 years | 1,629 | 0.1% | −4.3% | +277.3% |
| 30 years | 1,509 | 0.0% | +75.6% | +614.1% |

Of the 1,629 people who held for twenty years, one lost: whoever bought in June 1901 ended 4.3% down. Nobody lost over thirty years, and the worst case still gained 75.6%.

In this record, the long run is closer to twenty years than to ten.

## What this does not tell you

**Other countries.** The US has been one of the stronger markets of the past century. This does not show that twenty years is enough elsewhere.

**What you would keep.** Taxes and fees are left out. If you invest from another currency, exchange rates come on top.

**How much 1,629 is worth.** Two people who bought a month apart lived through nearly the same twenty years. The record holds only seven twenty-year stretches that do not overlap, which is not much to build a forecast on.

The data is Robert Shiller's [public monthly record](https://shillerdata.com/), used through September 2026. Before the S&P 500 existed it is joined to earlier indexes, and prices are monthly averages, so single-day highs and lows are missing. [The code](holding.py) downloads a [tidy copy](https://github.com/datasets/s-and-p-500) of that record and rebuilds the table.
