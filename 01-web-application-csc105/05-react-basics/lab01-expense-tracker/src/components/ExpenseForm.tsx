import { useState } from 'react';
import { EXPENSE_CATEGORIES, type Expense, type ExpenseCategory } from '../types/expense';

type ExpenseFormProps = {
  onAdd: (expense: Omit<Expense, 'id'>) => void;
};

function ExpenseForm({ onAdd }: ExpenseFormProps) {
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<ExpenseCategory | ''>('');
  const [amount, setAmount] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();  // Prevent page reload
    
    // Validation
    if (!description.trim() || !category || !amount) {
      alert('Please fill in all fields');
      return;
    }
    
    // Create expense object and call onAdd
    onAdd({
      description: description.trim(),
      category,
      amount: Number(amount),
      date: new Date().toLocaleDateString('th-TH')
    });
    
    // Clear form
    setDescription('');
    setCategory('');
    setAmount('');
  };

  return (
    <form style={{
      backgroundColor: '#fff',
      padding: '20px',
      borderRadius: '8px',
      marginBottom: '20px',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
    }} onSubmit={handleSubmit}>
      <h3 style={{ marginTop: 0 }}>Add New Expense</h3>
      
      <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', width: '100%' }}>
        <input
          type="text"
          placeholder="Description (e.g., Lunch)"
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
          onChange={(e) => setCategory(e.target.value as ExpenseCategory | '')}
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
          <option value="" disabled>
            Category
          </option>
          {EXPENSE_CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
        
        <input
          type="number"
          placeholder="Amount"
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
        
        <button
          type="submit"
          style={{
            backgroundColor: '#27ae60',
            color: 'white',
            border: 'none',
            padding: '10px 20px',
            borderRadius: '4px',
            cursor: 'pointer'
            ,
            flex: '1 1 120px',
            minWidth: '120px',
            maxWidth: '100%',
            boxSizing: 'border-box',
          }}
        >
          Add
        </button>
      </div>
    </form>
  );
}

export default ExpenseForm;
