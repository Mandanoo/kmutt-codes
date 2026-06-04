import { useEffect, useMemo, useState } from 'react';
import { EXPENSE_CATEGORIES, type Expense } from './types/expense';
import ExpenseForm from './components/ExpenseForm';
import ExpenseItem from './components/ExpenseItem';
import Balance from './components/Balance';

const STORAGE_KEY = 'expense-tracker:expenses:v1';

function loadExpensesFromStorage(): Expense[] {
  if (typeof window === 'undefined') return [];

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];

    const data: unknown = JSON.parse(raw);
    if (!Array.isArray(data)) return [];

    return data
      .map((item: unknown): Expense | null => {
        if (!item || typeof item !== 'object') return null;
        const record = item as Record<string, unknown>;

        const idRaw = record.id;
        const descriptionRaw = record.description;
        const amountRaw = record.amount;
        const dateRaw = record.date;
        const categoryRaw = record.category;

        const id = typeof idRaw === 'number' ? idRaw : Number(idRaw);
        const description = typeof descriptionRaw === 'string' ? descriptionRaw : '';
        const amount = typeof amountRaw === 'number' ? amountRaw : Number(amountRaw);
        const date = typeof dateRaw === 'string' ? dateRaw : '';

        const category =
          typeof categoryRaw === 'string' &&
          (EXPENSE_CATEGORIES as readonly string[]).includes(categoryRaw)
            ? categoryRaw
            : 'Other';

        if (!Number.isFinite(id) || !description || !Number.isFinite(amount) || !date) return null;

        return { id, description, category: category as Expense['category'], amount, date };
      })
      .filter((e): e is Expense => e !== null);
  } catch {
    return [];
  }
}

function App() {
  const [expenses, setExpenses] = useState<Expense[]>(() => loadExpensesFromStorage());

  const handleAddExpense = (newExpense: Omit<Expense, 'id'>) => {
    const expense: Expense = {
      ...newExpense,
      id: Date.now(),
    };
    setExpenses([...expenses, expense]);
  };

  const handleUpdateExpense = (
    id: number,
    updates: Pick<Expense, 'description' | 'category' | 'amount'>,
  ) => {
    setExpenses(expenses.map((expense) => (expense.id === id ? { ...expense, ...updates } : expense)));
  };

  const handleDeleteExpense = (id: number) => {
    setExpenses(expenses.filter((expense) => expense.id !== id));
  };

  const totalSpent = expenses.reduce((sum, expense) => sum + expense.amount, 0);
  const expensesByCategory = useMemo(() => {
    return expenses.reduce<Record<string, Expense[]>>((acc, expense) => {
      (acc[expense.category] ??= []).push(expense);
      return acc;
    }, {});
  }, [expenses]);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses));
  }, [expenses]);

  return (
    <div
      style={{
        maxWidth: '500px',
        margin: '0 auto',
        padding: '20px',
        fontFamily: 'Arial, sans-serif',
      }}
    >
      <h1 style={{ textAlign: 'center' }}>{'\u{1F4B0}'} My Expense Tracker</h1>

      <Balance total={totalSpent} />

      <ExpenseForm onAdd={handleAddExpense} />

      <div>
        <h3>{'\u{1F4CB}'} Expense List</h3>
        {expenses.length === 0 ? (
          <p style={{ textAlign: 'center', color: '#999' }}>No expenses yet. Add one above!</p>
        ) : (
          EXPENSE_CATEGORIES.map((category) => {
            const categoryExpenses = expensesByCategory[category] ?? [];
            if (categoryExpenses.length === 0) return null;

            const categoryTotal = categoryExpenses.reduce((sum, e) => sum + e.amount, 0);

            return (
              <div
                key={category}
                style={{
                  backgroundColor: '#fff',
                  padding: '16px',
                  borderRadius: '8px',
                  marginBottom: '12px',
                  boxShadow: '0 2px 4px rgba(0,0,0,0.06)',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'baseline',
                    gap: '12px',
                    marginBottom: '10px',
                    flexWrap: 'wrap',
                  }}
                >
                  <h4 style={{ margin: 0 }}>{category}</h4>
                  <span style={{ color: '#666', fontSize: '14px' }}>
                    Total: {categoryTotal.toLocaleString()}
                  </span>
                </div>

                {categoryExpenses.map((expense) => (
                  <ExpenseItem
                    key={expense.id}
                    expense={expense}
                    onDelete={handleDeleteExpense}
                    onUpdate={handleUpdateExpense}
                    showCategory={false}
                  />
                ))}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}

export default App;
