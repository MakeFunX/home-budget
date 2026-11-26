/* HomeBudget store: state, localStorage persistence, and the month math.
   Everything the views show comes from here, so the numbers stay consistent
   across pages. Amounts are plain dollars with two decimals. */

import { CATEGORIES, DEFAULT_MONTH, MONTHLY_BUDGETS, SEED_TRANSACTIONS } from './data.js';

const STORAGE_KEY = 'homebudget-v1';

export function freshState() {
  return {
    month: DEFAULT_MONTH,
    transactions: SEED_TRANSACTIONS.map((t) => ({ ...t })),
    budgets: { ...MONTHLY_BUDGETS },
  };
}

export function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return freshState();
    const parsed = JSON.parse(raw);
    if (!parsed || !Array.isArray(parsed.transactions) || typeof parsed.budgets !== 'object') {
      return freshState();
    }
    return {
      month: typeof parsed.month === 'string' ? parsed.month : DEFAULT_MONTH,
      transactions: parsed.transactions,
      budgets: { ...MONTHLY_BUDGETS, ...parsed.budgets },
    };
  } catch {
    return freshState();
  }
}

export function saveState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    /* Storage full or unavailable: the page still works in memory. */
  }
}

export function resetSample(state) {
  const fresh = freshState();
  state.transactions = fresh.transactions;
  state.budgets = fresh.budgets;
  state.month = fresh.month;
  saveState(state);
}

export function monthOf(date) {
  return String(date).slice(0, 7);
}

export function monthTransactions(state, month) {
  return state.transactions.filter((t) => monthOf(t.date) === month);
}

export function monthLabel(month) {
  const [year, m] = month.split('-');
  const names = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  return `${names[Number(m) - 1] || ''} ${year}`;
}

export function totals(state, month) {
  const rows = monthTransactions(state, month);
  let income = 0;
  let spent = 0;
  for (const t of rows) {
    if (t.kind === 'income') income += t.amount;
    else spent += t.amount;
  }
  income = Math.round(income * 100) / 100;
  spent = Math.round(spent * 100) / 100;
  const remaining = Math.round((income - spent) * 100) / 100;
  const savingsRate = income > 0 ? Math.round((remaining / income) * 100) : 0;
  return { income, spent, remaining, savingsRate, count: rows.length };
}

export function categorySpend(state, month) {
  const rows = monthTransactions(state, month).filter((t) => t.kind === 'expense');
  const spend = {};
  for (const c of CATEGORIES) spend[c.id] = 0;
  for (const t of rows) {
    if (t.category in spend) spend[t.category] = Math.round((spend[t.category] + t.amount) * 100) / 100;
  }
  return spend;
}

export function categoryLabel(id) {
  const found = CATEGORIES.find((c) => c.id === id);
  return found ? found.label : id;
}

export function categoryColor(id) {
  const found = CATEGORIES.find((c) => c.id === id);
  return found ? found.color : '#64748b';
}

export function expenseCategories() {
  return CATEGORIES.filter((c) => c.id !== 'income');
}

export function addTransaction(state, entry) {
  const amount = Number(entry.amount);
  if (!Number.isFinite(amount) || amount <= 0) return { ok: false, error: 'Enter an amount above $0.' };
  if (!entry.date || !entry.note || !entry.note.trim()) return { ok: false, error: 'Give the entry a date and a short note.' };
  const kind = entry.kind === 'income' ? 'income' : 'expense';
  const category = kind === 'income' ? 'income' : entry.category;
  const tx = {
    id: `u${Date.now().toString(36)}${Math.floor(Math.random() * 1000)}`,
    date: entry.date,
    kind,
    category,
    note: entry.note.trim().slice(0, 80),
    amount: Math.round(amount * 100) / 100,
  };
  state.transactions.push(tx);
  saveState(state);
  return { ok: true, tx };
}

export function deleteTransaction(state, id) {
  const before = state.transactions.length;
  state.transactions = state.transactions.filter((t) => t.id !== id);
  if (state.transactions.length !== before) saveState(state);
  return state.transactions.length < before;
}

export function setBudget(state, category, value) {
  const amount = Number(value);
  if (!Number.isFinite(amount) || amount < 0) return false;
  state.budgets[category] = Math.round(amount * 100) / 100;
  saveState(state);
  return true;
}

export function money(n) {
  return `$${Number(n).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

export function shortDate(date) {
  const [, m, d] = String(date).split('-');
  return `${m}/${d}`;
}
