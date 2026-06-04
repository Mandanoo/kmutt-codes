import { useState, useMemo, useCallback, useEffect } from 'react';
import type { Expense } from './types/expense';
import ExpenseForm from './components/ExpenseForm';
import CategoryGroup from './components/CategoryGroup';
import Balance from './components/Balance';
import { containerStyle } from './styles/commonStyles';

const PRESET_CATEGORIES = ['Food', 'Transport', 'Entertainment'];
const STORAGE_KEYS = {
  EXPENSES: 'expenses',
  CATEGORIES: 'categories'
};

function App() {
  const [expenses, setExpenses] = useState<Expense[]>(() => {
    const stored = localStorage.getItem(STORAGE_KEYS.EXPENSES);
    return stored ? JSON.parse(stored) : [];
  });

  const [categories, setCategories] = useState<string[]>(() => {
    const stored = localStorage.getItem(STORAGE_KEYS.CATEGORIES);
    return stored ? JSON.parse(stored) : PRESET_CATEGORIES;
  });

  // Save expenses to localStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.EXPENSES, JSON.stringify(expenses));
  }, [expenses]);

  // Save categories to localStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.CATEGORIES, JSON.stringify(categories));
  }, [categories]);

  const handleAddExpense = useCallback((newExpense: Omit<Expense, 'id'>) => {
    const expense: Expense = {
      ...newExpense,
      id: Date.now()
    };
    setExpenses(prev => [...prev, expense]);
  }, []);

  const handleDeleteExpense = useCallback((id: number) => {
    setExpenses(prev => prev.filter(expense => expense.id !== id));
  }, []);

  const handleEditExpense = useCallback((id: number, updatedData: Omit<Expense, 'id' | 'date'>) => {
    setExpenses(prev =>
      prev.map(expense =>
        expense.id === id ? { ...expense, ...updatedData } : expense
      )
    );
  }, []);

  const handleAddCategory = useCallback((newCategory: string) => {
    setCategories(prev => {
      if (newCategory.trim() && !prev.includes(newCategory)) {
        return [...prev, newCategory];
      }
      return prev;
    });
  }, []);

  const totalSpent = useMemo(
    () => expenses.reduce((sum, expense) => sum + expense.amount, 0),
    [expenses]
  );

  // Group expenses by category
  const groupedExpenses = useMemo(() => {
    return categories.reduce((acc, cat) => {
      const categoryExpenses = expenses.filter(expense => expense.category === cat);
      if (categoryExpenses.length > 0) {
        acc[cat] = categoryExpenses;
      }
      return acc;
    }, {} as Record<string, Expense[]>);
  }, [expenses, categories]);

  return (
    <div style={containerStyle}>
      <h1 style={{ textAlign: 'center' }}>💰 My Expense Tracker</h1>
      
      <Balance total={totalSpent} />
      
      <ExpenseForm onAdd={handleAddExpense} categories={categories} onAddCategory={handleAddCategory} />
      
      <div>
        <h3>📋 Expense List</h3>
        {expenses.length === 0 ? (
          <p style={{ textAlign: 'center', color: '#999' }}>
            No expenses yet. Add one above!
          </p>
        ) : (
          Object.entries(groupedExpenses).map(([category, categoryExpenses]) => (
            <CategoryGroup
              key={category}
              category={category}
              expenses={categoryExpenses}
              onDelete={handleDeleteExpense}
              onEdit={handleEditExpense}
              categories={categories}
            />
          ))
        )}
      </div>
    </div>
  );
}

export default App;