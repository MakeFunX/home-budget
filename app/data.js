/* HomeBudget seed data: one household's November 2026.
   28 transactions: 4 income ($5,170.00) and 24 expenses ($3,908.89),
   leaving $1,261.11 unspent, a 24% savings rate. */

export const DEFAULT_MONTH = '2026-11';

export const CATEGORIES = [
  { id: 'housing', label: 'Housing', color: '#0f766e' },
  { id: 'groceries', label: 'Groceries', color: '#65a30d' },
  { id: 'dining', label: 'Dining out', color: '#ea580c' },
  { id: 'transport', label: 'Transport', color: '#0284c7' },
  { id: 'utilities', label: 'Utilities', color: '#7c3aed' },
  { id: 'entertainment', label: 'Entertainment', color: '#db2777' },
  { id: 'health', label: 'Health', color: '#0891b2' },
  { id: 'shopping', label: 'Shopping', color: '#b45309' },
  { id: 'subscriptions', label: 'Subscriptions', color: '#64748b' },
  { id: 'income', label: 'Income', color: '#15803d' },
];

export const MONTHLY_BUDGETS = {
  housing: 1800,
  groceries: 800,
  dining: 150,
  transport: 200,
  utilities: 320,
  entertainment: 220,
  health: 120,
  shopping: 500,
  subscriptions: 40,
};

export const SEED_TRANSACTIONS = [
  { id: 't01', date: '2026-11-01', kind: 'income', category: 'income', note: 'November salary', amount: 4200 },
  { id: 't02', date: '2026-11-01', kind: 'expense', category: 'housing', note: 'Monthly rent', amount: 1788.14 },
  { id: 't03', date: '2026-11-02', kind: 'expense', category: 'groceries', note: 'Weekly shop — GreenMart', amount: 202.45 },
  { id: 't04', date: '2026-11-03', kind: 'expense', category: 'utilities', note: 'Electric bill', amount: 116.3 },
  { id: 't05', date: '2026-11-04', kind: 'expense', category: 'transport', note: 'Monthly bus pass', amount: 68 },
  { id: 't06', date: '2026-11-05', kind: 'expense', category: 'dining', note: 'Takeaway dinner', amount: 44.8 },
  { id: 't07', date: '2026-11-06', kind: 'expense', category: 'subscriptions', note: 'Streaming bundle', amount: 34.99 },
  { id: 't08', date: '2026-11-07', kind: 'expense', category: 'entertainment', note: 'Cinema night', amount: 52 },
  { id: 't09', date: '2026-11-08', kind: 'expense', category: 'health', note: 'Pharmacy', amount: 48.6 },
  { id: 't10', date: '2026-11-09', kind: 'expense', category: 'groceries', note: 'Weekly shop — GreenMart', amount: 184.2 },
  { id: 't11', date: '2026-11-10', kind: 'expense', category: 'transport', note: 'Fuel', amount: 72.4 },
  { id: 't12', date: '2026-11-11', kind: 'expense', category: 'utilities', note: 'Internet', amount: 69 },
  { id: 't13', date: '2026-11-12', kind: 'expense', category: 'dining', note: 'Lunch with colleagues', amount: 28.5 },
  { id: 't14', date: '2026-11-13', kind: 'expense', category: 'shopping', note: 'New running shoes', amount: 129.99 },
  { id: 't15', date: '2026-11-14', kind: 'income', category: 'income', note: 'Freelance design work', amount: 620 },
  { id: 't16', date: '2026-11-14', kind: 'expense', category: 'health', note: 'Gym membership', amount: 45 },
  { id: 't17', date: '2026-11-15', kind: 'expense', category: 'groceries', note: 'Weekly shop — GreenMart', amount: 191.85 },
  { id: 't18', date: '2026-11-16', kind: 'expense', category: 'utilities', note: 'Water bill', amount: 51.75 },
  { id: 't19', date: '2026-11-17', kind: 'expense', category: 'dining', note: 'Coffee and brunch', amount: 37.6 },
  { id: 't20', date: '2026-11-18', kind: 'expense', category: 'entertainment', note: 'Concert ticket', amount: 118 },
  { id: 't21', date: '2026-11-19', kind: 'expense', category: 'shopping', note: 'Household supplies', amount: 93.25 },
  { id: 't22', date: '2026-11-20', kind: 'income', category: 'income', note: 'Returned jacket refund', amount: 180 },
  { id: 't23', date: '2026-11-20', kind: 'expense', category: 'groceries', note: 'Weekly shop — GreenMart', amount: 194.83 },
  { id: 't24', date: '2026-11-21', kind: 'expense', category: 'transport', note: 'Taxi home', amount: 32.3 },
  { id: 't25', date: '2026-11-22', kind: 'expense', category: 'utilities', note: 'Phone plan', amount: 55 },
  { id: 't26', date: '2026-11-23', kind: 'expense', category: 'entertainment', note: 'Book and magazine', amount: 29.95 },
  { id: 't27', date: '2026-11-24', kind: 'expense', category: 'shopping', note: 'Winter coat', amount: 219.99 },
  { id: 't28', date: '2026-11-28', kind: 'income', category: 'income', note: 'Savings interest', amount: 170 },
];
