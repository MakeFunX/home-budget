/* HomeBudget bootstrap: hash routing plus the wiring for the controls the
   views render (month picker, add form, delete buttons, budget inputs).
   window.__shotReady is false while a page renders and true once it is on
   screen, so a screenshot script knows when to capture.

   Routes:
     #/                dashboard
     #/transactions    add, list and delete entries
     #/budgets         per-category limits
     #/insights        what the numbers say
     #/guide           the 5-step routine and the 50 / 30 / 20 rule */

import { drawBars, drawDonut, drawMonthBars } from './charts.js';
import { addTransaction, categorySpend, deleteTransaction, expenseCategories, loadState, resetSample, setBudget, totals } from './store.js';
import { budgetsPage, dashboard, guidePage, insightsPage, notFound, transactionsPage } from './views.js';

const app = document.getElementById('app');
const state = loadState();

function paintCharts(route) {
  if (route === '/') {
    const spend = categorySpend(state, state.month);
    const slices = expenseCategories()
      .map((c) => ({ label: c.label, value: spend[c.id], color: c.color }))
      .filter((s) => s.value > 0)
      .sort((a, b) => b.value - a.value);
    const t = totals(state, state.month);
    drawDonut(document.getElementById('donut'), slices, 'spent', `$${t.spent.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}`);
  }
  if (route === '/insights') {
    const spend = categorySpend(state, state.month);
    const rows = expenseCategories().map((c) => ({
      label: c.label,
      value: spend[c.id],
      budget: state.budgets[c.id],
      color: c.color,
    }));
    drawBars(document.getElementById('bars'), rows);
    const days = Array.from({ length: 30 }, (_, i) => ({ label: `Nov ${i + 1}`, value: 0 }));
    for (const tx of state.transactions) {
      if (tx.kind !== 'expense' || !tx.date.startsWith(state.month)) continue;
      const day = Number(tx.date.slice(8, 10));
      if (day >= 1 && day <= 30) days[day - 1].value = Math.round((days[day - 1].value + tx.amount) * 100) / 100;
    }
    drawMonthBars(document.getElementById('month-bars'), days);
  }
}

function wire(route) {
  const picker = document.getElementById('month-picker');
  if (picker) {
    picker.addEventListener('change', () => {
      state.month = picker.value || state.month;
      render();
    });
  }
  const form = document.getElementById('add-form');
  if (form) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const data = new FormData(form);
      const result = addTransaction(state, {
        date: data.get('date'),
        note: data.get('note'),
        kind: data.get('kind'),
        category: data.get('category'),
        amount: data.get('amount'),
      });
      const msg = document.getElementById('form-msg');
      if (result.ok) {
        render();
      } else if (msg) {
        msg.textContent = result.error;
      }
    });
  }
  app.querySelectorAll('[data-delete]').forEach((btn) => {
    btn.addEventListener('click', () => {
      deleteTransaction(state, btn.getAttribute('data-delete'));
      render();
    });
  });
  app.querySelectorAll('[data-budget]').forEach((input) => {
    input.addEventListener('change', () => {
      if (setBudget(state, input.getAttribute('data-budget'), input.value)) render();
    });
  });
  const reset = document.getElementById('reset-sample');
  if (reset) {
    reset.addEventListener('click', () => {
      resetSample(state);
      render();
    });
  }
}

function render() {
  window.__shotReady = false;
  const route = location.hash.replace(/^#/, '') || '/';
  const page = route === '/' ? dashboard(state)
    : route === '/transactions' ? transactionsPage(state)
    : route === '/budgets' ? budgetsPage(state)
    : route === '/insights' ? insightsPage(state)
    : route === '/guide' ? guidePage()
    : notFound();
  const titles = {
    '/': 'HomeBudget — your household budget',
    '/transactions': 'Transactions | HomeBudget',
    '/budgets': 'Budgets | HomeBudget',
    '/insights': 'Insights | HomeBudget',
    '/guide': 'Guide | HomeBudget',
  };
  document.title = titles[route] || 'HomeBudget';
  app.innerHTML = page;
  document.querySelectorAll('.nav a').forEach((a) => {
    a.classList.toggle('active', a.getAttribute('href') === `#${route}`);
  });
  paintCharts(route);
  wire(route);
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener('hashchange', render);
render();
