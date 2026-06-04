import { useState, useCallback } from 'react';
import type { Expense } from '../types/expense';
import { inputStyle, primaryButtonStyle, secondaryButtonStyle, cancelButtonStyle, formStyle } from '../styles/commonStyles';

type ExpenseFormProps = {
  onAdd: (expense: Omit<Expense, 'id'>) => void;
  categories: string[];
  onAddCategory: (category: string) => void;
};

function ExpenseForm({ onAdd, categories, onAddCategory }: ExpenseFormProps) {
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('');
  const [showCustomCategory, setShowCustomCategory] = useState(false);
  const [customCategory, setCustomCategory] = useState('');

  const resetForm = useCallback(() => {
    setDescription('');
    setAmount('');
    setCategory('');
    setShowCustomCategory(false);
    setCustomCategory('');
  }, []);

  const handleSubmit = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    
    // Validation
    if (!description.trim() || !amount || !category.trim()) {
      alert('Please fill in all fields');
      return;
    }
    
    // Handle custom category
    let finalCategory = category;
    if (showCustomCategory && customCategory.trim()) {
      finalCategory = customCategory.trim();
      onAddCategory(finalCategory);
    }
    
    // Create expense object and call onAdd
    onAdd({
      description: description.trim(),
      amount: Number(amount),
      date: new Date().toLocaleDateString('th-TH'),
      category: finalCategory
    });
    
    resetForm();
  }, [description, amount, category, showCustomCategory, customCategory, onAdd, onAddCategory, resetForm]);

  return (
    <form style={formStyle} onSubmit={handleSubmit}>
      <h3 style={{ marginTop: 0 }}>Add New Expense</h3>
      
      <div style={{ display: 'flex', gap: '10px', marginBottom: '10px' }}>
        <input
          type="text"
          placeholder="Description (e.g., Lunch)"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          style={{ ...inputStyle, flex: 2 }}
        />
        
        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          style={{ ...inputStyle, flex: 1 }}
        />
        
        <button type="submit" style={primaryButtonStyle}>
          Add
        </button>
      </div>

      <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
        {!showCustomCategory ? (
          <>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              style={{ ...inputStyle, flex: 1, paddingRight: '50px' }}
            >
              <option value="">Select Category</option>
              {categories.map(cat => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={() => setShowCustomCategory(true)}
              style={secondaryButtonStyle}
            >
              + New
            </button>
          </>
        ) : (
          <>
            <input
              type="text"
              placeholder="Custom category name"
              value={customCategory}
              onChange={(e) => setCustomCategory(e.target.value)}
              style={{ ...inputStyle, flex: 1 }}
            />
            <button
              type="button"
              onClick={() => {
                setShowCustomCategory(false);
                setCustomCategory('');
              }}
              style={cancelButtonStyle}
            >
              Cancel
            </button>
          </>
        )}
      </div>
    </form>
  );
}

export default ExpenseForm;