import { useState } from 'react';
import type { Priority, Task } from '../types/task';

type TaskFormProps = {
  onAdd: (task: Omit<Task, 'id'>) => void;
};

function TaskForm({ onAdd }: TaskFormProps) {
  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState<Priority>('medium');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!title.trim()) return;

    onAdd({ title: title.trim(), priority, completed: false });

    setTitle('');
    setPriority('medium');
  };

  const fieldStyle: React.CSSProperties = {
    padding: '9px 14px',
    border: '1px solid #ddd',
    borderRadius: '8px',
    fontSize: '0.9rem',
    outline: 'none',
    color: '#333',
    background: '#fff',
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
      <input
        type="text"
        placeholder="Task title..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        style={{ ...fieldStyle, flex: 1 }}
      />

      <select
        value={priority}
        onChange={(e) => setPriority(e.target.value as Priority)}
        style={fieldStyle}
      >
        <option value="medium">Medium</option>
        <option value="high">High</option>
        <option value="low">Low</option>
      </select>

      <button
        type="submit"
        style={{
          padding: '9px 20px',
          background: '#5b9bd5',
          color: '#fff',
          border: 'none',
          borderRadius: '8px',
          fontSize: '0.9rem',
          fontWeight: 600,
          cursor: 'pointer',
        }}
      >
        Add
      </button>
    </form>
  );
}

export default TaskForm;