/* HomeBudget views: one render function per hash route. Each returns plain
   HTML; main.js drops it into #app and wires the controls. All user text
   passes through esc() before it reaches the page. */

import { CATEGORIES } from './data.js';
import {
  categoryColor, categoryLabel, categorySpend, expenseCategories,
  money, monthLabel, monthTransactions, shortDate, totals,
} from './store.js';

export function esc(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function monthPicker(state) {
  return `<label class="month-picker">Month
    <input type="month" id="month-picker" value="${esc(state.month)}" min="2026-01" max="2026-12">
  </label>`;
}

function statCards(t) {
  return `<section class="stats" aria-label="Monthly totals">
    <div class="stat"><span class="stat-label">Income</span><strong class="stat-value income">${money(t.income)}</strong><span class="stat-sub">${t.count} entries this month</span></div>
    <div class="stat"><span class="stat-label">Spent</span><strong class="stat-value spent">${money(t.spent)}</strong><span class="stat-sub">across all categories</span></div>
    <div class="stat"><span class="stat-label">Remaining</span><strong class="stat-value ${t.remaining < 0 ? 'over' : 'left'}">${money(t.remaining)}</strong><span class="stat-sub">${t.remaining < 0 ? 'over budget this month' : 'left to spend or save'}</span></div>
    <div class="stat"><span class="stat-label">Savings rate</span><strong class="stat-value">${t.savingsRate}%</strong><span class="stat-sub">of income kept this month</span></div>
  </section>`;
}

function meterRow(label, spent, budget, color) {
  const pct = budget > 0 ? Math.min(100, Math.round((spent / budget) * 100)) : 0;
  const over = spent > budget;
  return `<div class="meter-row">
    <div class="meter-head"><span>${esc(label)}</span><span>${money(spent)} of ${money(budget)} · ${pct}%</span></div>
    <div class="meter"><div class="meter-fill ${over ? 'over' : ''}" style="width:${pct}%;background:${over ? '#dc2626' : color}"></div></div>
  </div>`;
}

export function dashboard(state) {
  const t = totals(state, state.month);
  const spend = categorySpend(state, state.month);
  const slices = expenseCategories()
    .map((c) => ({ id: c.id, label: c.label, value: spend[c.id], color: c.color }))
    .filter((s) => s.value > 0)
    .sort((a, b) => b.value - a.value);
  const recent = monthTransactions(state, state.month)
    .slice()
    .sort((a, b) => (a.date < b.date ? 1 : -1))
    .slice(0, 6);
  const top = slices.slice(0, 4);
  return `<div class="page-head"><div><h1>${esc(monthLabel(state.month))} at a glance</h1>
    <p class="lede">Your household money for the month: what came in, what went out, and what is left.</p></div>
    ${monthPicker(state)}</div>
  ${statCards(t)}
  <div class="grid-2">
    <section class="card"><h2>Where the money went</h2>
      <canvas id="donut" class="donut" width="300" height="300" aria-label="Spending by category"></canvas>
      <ul class="legend">${slices.map((s) => `<li><span class="dot" style="background:${s.color}"></span>${esc(s.label)}<b>${money(s.value)}</b></li>`).join('')}</ul>
    </section>
    <section class="card"><h2>Budget check</h2>
      ${top.map((s) => meterRow(s.label, s.value, state.budgets[s.id], s.color)).join('')}
      <p class="card-note">Housing is the biggest slice at ${money(spend.housing)} — ${t.spent > 0 ? Math.round((spend.housing / t.spent) * 100) : 0}% of everything spent.</p>
      <p><a class="btn" href="#/budgets">See all budgets →</a></p>
    </section>
  </div>
  <section class="card"><h2>Latest entries</h2>
    <ul class="tx-list">${recent.map((tx) => `<li><span class="tx-date">${shortDate(tx.date)}</span><span class="tx-note">${esc(tx.note)}</span><span class="tx-cat">${esc(categoryLabel(tx.category))}</span><b class="${tx.kind}">${tx.kind === 'income' ? '+' : '−'}${money(tx.amount)}</b></li>`).join('') || '<li class="empty">No entries yet this month — add one below.</li>'}</ul>
    <p><a class="btn" href="#/transactions">Add or review entries →</a></p>
  </section>`;
}

export function transactionsPage(state) {
  const rows = monthTransactions(state, state.month)
    .slice()
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
  const cats = expenseCategories();
  return `<div class="page-head"><div><h1>Transactions</h1>
    <p class="lede">Every dollar in and out for ${esc(monthLabel(state.month))}. Add a new entry or remove a mistake.</p></div>
    ${monthPicker(state)}</div>
  <section class="card"><h2>Add an entry</h2>
    <form id="add-form" class="add-form">
      <label>Date <input type="date" name="date" value="${esc(state.month)}-15" required></label>
      <label>What was it? <input type="text" name="note" maxlength="80" placeholder="e.g. Weekly shop" required></label>
      <label>Type <select name="kind"><option value="expense">Expense</option><option value="income">Income</option></select></label>
      <label>Category <select name="category">${cats.map((c) => `<option value="${c.id}">${esc(c.label)}</option>`).join('')}</select></label>
      <label>Amount ($) <input type="number" name="amount" min="0.01" step="0.01" placeholder="0.00" required></label>
      <button class="btn primary" type="submit">Add entry</button>
    </form>
    <p class="form-msg" id="form-msg" role="status"></p>
  </section>
  <section class="card"><h2>${rows.length} entries</h2>
    <table class="tx-table">
      <thead><tr><th>Date</th><th>What</th><th>Category</th><th class="num">Amount</th><th></th></tr></thead>
      <tbody>${rows.map((tx) => `<tr>
        <td>${esc(tx.date)}</td><td>${esc(tx.note)}</td><td>${esc(categoryLabel(tx.category))}</td>
        <td class="num ${tx.kind}">${tx.kind === 'income' ? '+' : '−'}${money(tx.amount)}</td>
        <td><button class="btn small danger" data-delete="${esc(tx.id)}" type="button">Delete</button></td>
      </tr>`).join('') || '<tr><td colspan="5" class="empty">Nothing here yet — use the form above to add your first entry.</td></tr>'}</tbody>
    </table>
  </section>`;
}

export function budgetsPage(state) {
  const spend = categorySpend(state, state.month);
  const t = totals(state, state.month);
  const totalBudget = Object.values(state.budgets).reduce((a, b) => a + b, 0);
  return `<div class="page-head"><div><h1>Budgets</h1>
    <p class="lede">A limit for each category, set once and checked all month. Spent ${money(t.spent)} of a ${money(totalBudget)} plan.</p></div>
    ${monthPicker(state)}</div>
  <section class="card"><h2>Category budgets — ${esc(monthLabel(state.month))}</h2>
    ${expenseCategories().map((c) => {
      const spent = spend[c.id];
      const budget = state.budgets[c.id];
      const pct = budget > 0 ? Math.min(100, Math.round((spent / budget) * 100)) : 0;
      const left = Math.round((budget - spent) * 100) / 100;
      return `<div class="budget-card">
        <div class="budget-head"><span class="dot" style="background:${c.color}"></span><strong>${esc(c.label)}</strong>
        <span class="budget-amounts">${money(spent)} spent · ${left >= 0 ? money(left) + ' left' : money(-left) + ' over'} · ${pct}%</span></div>
        <div class="meter"><div class="meter-fill ${spent > budget ? 'over' : ''}" style="width:${pct}%;background:${spent > budget ? '#dc2626' : c.color}"></div></div>
        <label class="budget-edit">Monthly limit $ <input type="number" min="0" step="1" value="${budget}" data-budget="${c.id}"></label>
      </div>`;
    }).join('')}
    <p class="card-note">Change a limit and it saves at once. The black tick on the Insights chart marks each limit.</p>
  </section>`;
}

export function insightsPage(state) {
  const t = totals(state, state.month);
  const spend = categorySpend(state, state.month);
  const rows = monthTransactions(state, state.month).filter((x) => x.kind === 'expense');
  const sorted = rows.slice().sort((a, b) => b.amount - a.amount);
  const biggest = sorted[0];
  const topCat = expenseCategories()
    .map((c) => ({ label: c.label, spent: spend[c.id] }))
    .sort((a, b) => b.spent - a.spent)[0];
  const daily = t.spent > 0 ? Math.round((t.spent / 30) * 100) / 100 : 0;
  const needs = Math.round(t.income * 0.5);
  const wants = Math.round(t.income * 0.3);
  const saved = Math.round(t.income * 0.2);
  const insights = [];
  if (topCat) insights.push(`<strong>${esc(topCat.label)}</strong> is your biggest category at ${money(topCat.spent)} — ${t.spent > 0 ? Math.round((topCat.spent / t.spent) * 100) : 0}% of all spending.`);
  if (biggest) insights.push(`Biggest single expense: <strong>${esc(biggest.note)}</strong> at ${money(biggest.amount)} on ${esc(biggest.date)}.`);
  insights.push(`You spend about <strong>${money(daily)} a day</strong> on average this month.`);
  if (t.savingsRate >= 20) insights.push(`A <strong>${t.savingsRate}% savings rate</strong> clears the 20% rule-of-thumb — ${money(t.remaining)} is staying in your pocket.`);
  else insights.push(`Your savings rate is <strong>${t.savingsRate}%</strong> — under the 20% rule-of-thumb. Trimming dining out or subscriptions is the fastest way up.`);
  if (t.remaining < 0) insights.push(`You are <strong>${money(-t.remaining)} over</strong> your income this month. Check the Budgets page for the categories that ran past their limits.`);
  return `<div class="page-head"><div><h1>Insights</h1>
    <p class="lede">What the numbers say about ${esc(monthLabel(state.month))} — no guessing, just the data.</p></div>
    ${monthPicker(state)}</div>
  <section class="card"><h2>What stands out</h2>
    <ul class="insights">${insights.map((i) => `<li>${i}</li>`).join('')}</ul>
  </section>
  <div class="grid-2">
    <section class="card"><h2>Spent vs. budget</h2>
      <canvas id="bars" class="bars" aria-label="Spending versus budget by category"></canvas>
      <p class="card-note">Bars show what you spent; the black tick marks the budget you set.</p>
    </section>
    <section class="card"><h2>Spending through the month</h2>
      <canvas id="month-bars" class="month-bars" aria-label="Daily spending across the month"></canvas>
      <p class="card-note">Tall bars are big-spend days — rent lands on the 1st, the weekly shop repeats.</p>
    </section>
  </div>
  <section class="card"><h2>The 50 / 30 / 20 check</h2>
    <p>On ${money(t.income)} of income, the classic split would put about ${money(needs)} to needs, ${money(wants)} to wants, and ${money(saved)} to savings. Your real split this month: ${money(t.spent)} spent, ${money(t.remaining)} kept. The <a href="#/guide">guide</a> explains how to use this rule.</p>
  </section>`;
}

export function guidePage() {
  return `<div class="page-head"><div><h1>A calmer month with your money</h1>
    <p class="lede">Five steps, ten minutes a week. That is the whole system behind this site.</p></div></div>
  <section class="card"><h2>The 5-step routine</h2>
    <ol class="steps">
      <li><strong>Write down what comes in.</strong> Salary, freelance work, refunds — put every dollar of income on the Transactions page the day it arrives.</li>
      <li><strong>Give every dollar a category.</strong> Housing, groceries, transport and the rest. If it has no category, it has no limit, and it will quietly grow.</li>
      <li><strong>Set a limit per category.</strong> Start with last month's real spending, then trim one category by 10%. The Budgets page keeps the score.</li>
      <li><strong>Check in once a week.</strong> Five minutes on the dashboard: which meters are nearly full, and what is left? Adjust before the month runs out, not after.</li>
      <li><strong>Move what is left first.</strong> When the month ends, the remaining balance is savings — move it to a savings account before the new month starts spending it.</li>
    </ol>
  </section>
  <section class="card"><h2>The 50 / 30 / 20 rule, explained</h2>
    <p>Split your after-tax income three ways: <strong>50% needs</strong> (rent, bills, groceries, transport), <strong>30% wants</strong> (eating out, films, concerts, new clothes), <strong>20% savings</strong> (emergency fund, paying down debt, investing).</p>
    <div class="split">
      <div class="split-part needs" style="flex:50"><span>Needs · 50%</span><b>Rent, bills, food, travel</b></div>
      <div class="split-part wants" style="flex:30"><span>Wants · 30%</span><b>Eating out, fun, treats</b></div>
      <div class="split-part saves" style="flex:20"><span>Savings · 20%</span><b>Future you</b></div>
    </div>
    <p>On a $5,170 month like November's, that means about $2,585 for needs, $1,551 for wants, and $1,034 for savings. This household kept $1,261.11 — a 24% savings rate, ahead of the rule. The rule is a starting point, not a law: rent-heavy months bend the needs share up, and that is fine as long as savings stays above zero.</p>
  </section>
  <section class="card"><h2>Your data stays yours</h2>
    <p>Everything you enter lives only in this browser (localStorage). Nothing is sent anywhere, there is no account, and the <button class="btn small" id="reset-sample" type="button">Reset to sample data</button> button restores November's example month any time.</p>
  </section>`;
}

export function notFound() {
  return `<section class="card"><h1>Page not found</h1>
    <p class="lede">That page does not exist. Try the dashboard, transactions, budgets, insights, or the guide.</p>
    <p><a class="btn primary" href="#/">Back to the dashboard</a></p></section>`;
}

export { CATEGORIES };
