import { useMemo, useState } from 'react';
import { EXPENSE_CATEGORIES, type Expense, type ExpenseCategory } from '../types/expense';

type ExpenseItemProps = {
  expense: Expense;
  onDelete: (id: number) => void;
  onUpdate: (id: number, updates: Pick<Expense, 'description' | 'category' | 'amount'>) => void;
  showCategory?: boolean;
};

function ExpenseItem({ expense, onDelete, onUpdate, showCategory = true }: ExpenseItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [description, setDescription] = useState(expense.description);
  const [category, setCategory] = useState<ExpenseCategory>(expense.category);
  const [amount, setAmount] = useState(String(expense.amount));

  const parsedAmount = useMemo(() => Number(amount), [amount]);
  const BAHT = '\u0E3F';

  const startEdit = () => {
    setDescription(expense.description);
    setCategory(expense.category);
    setAmount(String(expense.amount));
    setIsEditing(true);
  };

  const cancelEdit = () => {
    setIsEditing(false);
    setDescription(expense.description);
    setCategory(expense.category);
    setAmount(String(expense.amount));
  };

  const saveEdit = () => {
    if (!description.trim() || !Number.isFinite(parsedAmount)) {
      alert('Please fill in all fields');
      return;
    }

    onUpdate(expense.id, {
      description: description.trim(),
      category,
      amount: parsedAmount,
    });
    setIsEditing(false);
  };

  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '12px',
        marginBottom: '8px',
        backgroundColor: '#f5f5f5',
        borderRadius: '8px',
        flexWrap: 'wrap',
        gap: '12px',
      }}
    >
      <div style={{ flex: '1 1 260px', minWidth: '220px' }}>
        {isEditing ? (
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <input
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              style={{
                flex: '2 1 220px',
                minWidth: '200px',
                maxWidth: '100%',
                padding: '10px',
                borderRadius: '4px',
                border: '1px solid #ddd',
                boxSizing: 'border-box',
              }}
            />

            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as ExpenseCategory)}
              style={{
                flex: '1 1 160px',
                minWidth: '140px',
                maxWidth: '100%',
                padding: '10px',
                borderRadius: '4px',
                border: '1px solid #ddd',
                backgroundColor: 'white',
                boxSizing: 'border-box',
              }}
            >
              {EXPENSE_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>

            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              style={{
                flex: '1 1 140px',
                minWidth: '120px',
                maxWidth: '100%',
                padding: '10px',
                borderRadius: '4px',
                border: '1px solid #ddd',
                boxSizing: 'border-box',
              }}
            />
          </div>
        ) : (
          <>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
              <strong>{expense.description}</strong>
              {showCategory && (
                <span
                  style={{
                    fontSize: '12px',
                    padding: '2px 8px',
                    borderRadius: '999px',
                    backgroundColor: '#e9eef5',
                    color: '#2c3e50',
                  }}
                >
                  {expense.category}
                </span>
              )}
            </div>
            <p style={{ margin: '4px 0', color: '#666', fontSize: '14px' }}>{expense.date}</p>
          </>
        )}
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
        {!isEditing && (
          <span style={{ color: '#e74c3c', fontWeight: 'bold' }}>
            - {BAHT}
            {expense.amount}
          </span>
        )}
        {isEditing ? (
          <>
            <button
              onClick={saveEdit}
              style={{
                backgroundColor: '#27ae60',
                color: 'white',
                border: 'none',
                padding: '6px 12px',
                borderRadius: '4px',
                cursor: 'pointer',
              }}
            >
              Save
            </button>
            <button
              onClick={cancelEdit}
              style={{
                backgroundColor: '#95a5a6',
                color: 'white',
                border: 'none',
                padding: '6px 12px',
                borderRadius: '4px',
                cursor: 'pointer',
              }}
            >
              Cancel
            </button>
          </>
        ) : (
          <button
            onClick={startEdit}
            style={{
              backgroundColor: '#3498db',
              color: 'white',
              border: 'none',
              padding: '6px 12px',
              borderRadius: '4px',
              cursor: 'pointer',
            }}
          >
            Edit
          </button>
        )}
        <button
          onClick={() => onDelete(expense.id)}
          style={{
            backgroundColor: '#e74c3c',
            color: 'white',
            border: 'none',
            padding: '6px 12px',
            borderRadius: '4px',
            cursor: 'pointer',
          }}
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default ExpenseItem;
