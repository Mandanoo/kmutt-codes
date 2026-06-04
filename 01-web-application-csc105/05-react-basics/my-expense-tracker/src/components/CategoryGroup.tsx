import type { Expense } from '../types/expense';
import ExpenseItem from './ExpenseItem';
import { categoryContainerStyle } from '../styles/commonStyles';

type CategoryGroupProps = {
  category: string;
  expenses: Expense[];
  onDelete: (id: number) => void;
  onEdit: (id: number, updatedData: Omit<Expense, 'id' | 'date'>) => void;
  categories?: string[];
};

function CategoryGroup({ category, expenses, onDelete, onEdit, categories = [] }: CategoryGroupProps) {
  const subtotal = expenses.reduce((sum, expense) => sum + expense.amount, 0);

  return (
    <div style={categoryContainerStyle}>
      <h4 style={{ margin: '0 0 12px 0', color: '#3498db' }}>
        {category}
      </h4>
      <div>
        {expenses.map(expense => (
          <ExpenseItem
            key={expense.id}
            expense={expense}
            onDelete={onDelete}
            onEdit={onEdit}
            categories={categories}
          />
        ))}
      </div>
      <div
        style={{
          marginTop: '10px',
          paddingTop: '10px',
          borderTop: '1px solid #ddd',
          textAlign: 'right'
        }}
      >
        <strong style={{ color: '#e74c3c' }}>
          Subtotal: ฿{subtotal}
        </strong>
      </div>
    </div>
  );
}

export default CategoryGroup;
