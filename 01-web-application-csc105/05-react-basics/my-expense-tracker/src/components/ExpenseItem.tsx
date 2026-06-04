import { useState, useCallback } from 'react';
import type { Expense } from '../types/expense';
import { expenseItemStyle, deleteButtonStyle, inputStyle } from '../styles/commonStyles';

type ExpenseItemProps = {
  expense: Expense;
  onDelete: (id: number) => void;
  onEdit: (id: number, updatedData: Omit<Expense, 'id' | 'date'>) => void;
  categories: string[];
};

function ExpenseItem({ expense, onDelete, onEdit, categories }: ExpenseItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editDescription, setEditDescription] = useState(expense.description);
  const [editAmount, setEditAmount] = useState(String(expense.amount));
  const [editCategory, setEditCategory] = useState(expense.category);

  const handleDelete = useCallback(() => {
    onDelete(expense.id);
  }, [expense.id, onDelete]);

  const handleSave = useCallback(() => {
    if (!editDescription.trim() || !editAmount || !editCategory.trim()) {
      alert('Please fill in all fields');
      return;
    }
    
    onEdit(expense.id, {
      description: editDescription.trim(),
      amount: Number(editAmount),
      category: editCategory
    });
    
    setIsEditing(false);
  }, [editDescription, editAmount, editCategory, expense.id, onEdit]);

  const handleCancel = useCallback(() => {
    setEditDescription(expense.description);
    setEditAmount(String(expense.amount));
    setEditCategory(expense.category);
    setIsEditing(false);
  }, [expense]);

  if (isEditing) {
    return (
      <div style={{ ...expenseItemStyle, marginBottom: '0px', flexDirection: 'column', alignItems: 'stretch', gap: '10px', paddingBottom: '15px' }}>
        <div style={{ display: 'flex', gap: '10px', width: '100%' }}>
          <input
            type="text"
            value={editDescription}
            onChange={(e) => setEditDescription(e.target.value)}
            style={{ ...inputStyle, flex: 2, minWidth: 0, boxSizing: 'border-box' }}
          />
          <input
            type="number"
            value={editAmount}
            onChange={(e) => setEditAmount(e.target.value)}
            style={{ ...inputStyle, flex: 1, minWidth: 0, boxSizing: 'border-box' }}
          />
          <select
            value={editCategory}
            onChange={(e) => setEditCategory(e.target.value)}
            style={{ ...inputStyle, flex: 1, minWidth: '160px', boxSizing: 'border-box', paddingRight: '50px' }}
          >
            {categories.map(cat => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>
        <div style={{ display: 'flex', gap: '10px' }}>
          <button
            onClick={handleSave}
            style={{
              backgroundColor: 'transparent',
              color: '#27ae60',
              border: '2px solid #27ae60',
              padding: '8px 16px',
              borderRadius: '4px',
              cursor: 'pointer',
              fontWeight: 'bold'
            }}
          >
            Save
          </button>
          <button
            onClick={handleCancel}
            style={{
              backgroundColor: 'transparent',
              color: '#95a5a6',
              border: '2px solid #95a5a6',
              padding: '8px 16px',
              borderRadius: '4px',
              cursor: 'pointer'
            }}
          >
            Cancel
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={expenseItemStyle}>
      <div>
        <strong>{expense.description}</strong>
        <p style={{ margin: '4px 0', color: '#666', fontSize: '14px' }}>
          {expense.date}
        </p>
      </div>
      
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <span style={{ color: '#e74c3c', fontWeight: 'bold' }}>
          - ฿{expense.amount}
        </span>
        <button
          onClick={() => setIsEditing(true)}
          style={{
            backgroundColor: '#3498db',
            color: 'white',
            border: 'none',
            padding: '6px 12px',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          ✎
        </button>
        <button onClick={handleDelete} style={deleteButtonStyle}>
          🗑️
        </button>
      </div>
    </div>
  );
}

export default ExpenseItem;