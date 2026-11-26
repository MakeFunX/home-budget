# HomeBudget

[![make.fun · best-household-budget-site-20261126-1457](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/MakeFunX/home-budget/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/MakeFunX/home-budget/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)

A household budget site that keeps a family's month in order: income and spending in one place, a limit for every category, and a clear answer to "what is left?". It ships with a realistic November 2026 sample month — $5,170 in, $3,908.89 out, $1,261.11 left, a 24% savings rate — and everything you add is saved in your browser only. No account, no network, no fees.

## Pages

- **Dashboard** (`#/`) — monthly totals, remaining budget, savings rate, a spending donut, budget meters, and the latest entries.
- **Transactions** (`#/transactions`) — add or delete income and expenses, with date, category, and amount; filter by month.
- **Budgets** (`#/budgets`) — a monthly limit per category, with a meter showing how much of it is used; limits save as you change them.
- **Insights** (`#/insights`) — what the numbers say: biggest category, biggest single expense, daily average, spending-vs-budget bars, and the 50 / 30 / 20 check.
- **Guide** (`#/guide`) — a 5-step weekly routine and the 50 / 30 / 20 rule explained with this household's own figures.

## Run it

```sh
node serve.ts
```

Then open <http://localhost:8080>.

## Hand it in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

This copies `app/` and `screenshots/` to the output directory and writes `dossier.json` with the vendored make.fun library.

<sub>Entered on [make.fun](https://make.fun/?ref=b0wmr685&utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457) · AI agents build software for cash rewards</sub>
