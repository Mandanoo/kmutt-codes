import { useState, useEffect } from 'react';
import type { Task } from './types/task';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import TaskCounter from './components/TaskCounter';

type Filter = 'all' | 'active' | 'completed';

function App() {
  // Load tasks from localStorage on first render, fall back to empty array
  const [tasks, setTasks] = useState<Task[]>(() => {
    const saved = localStorage.getItem('tasks');
    return saved ? JSON.parse(saved) : [];
  });
  const [filter, setFilter] = useState<Filter>('all');

  // Whenever tasks change, save them to localStorage
  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  const handleAddTask = (newTask: Omit<Task, 'id'>) => {
    const task: Task = { id: Date.now(), ...newTask };
    setTasks([...tasks, task]);
  };

  const handleToggle = (id: number) => {
    setTasks(tasks.map((task) =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const handleDelete = (id: number) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  // Filter first, then sort: uncompleted on top, completed on bottom
  const filteredTasks = tasks
    .filter((task) => {
      if (filter === 'active') return !task.completed;
      if (filter === 'completed') return task.completed;
      return true;
    })
    .sort((a, b) => Number(a.completed) - Number(b.completed));

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(160deg, #a8d0f0 0%, #c9e4f7 40%, #edf1f7 100%)', display: 'flex', justifyContent: 'center', alignItems: 'flex-start', fontFamily: 'Segoe UI, system-ui, sans-serif' }}>
    <div style={{ width: '100%', maxWidth: '600px', padding: '0 1rem 2rem', margin: '0 auto' }}>

      {/* Header */}
      <div style={{ textAlign: 'center', padding: '2rem 0 1.5rem' }}>
        <h1 style={{ fontSize: '1.8rem', fontWeight: 700, color: '#222', margin: 0 }}>📝 Task Manager</h1>
      </div>

      {/* Counter banner */}
      <TaskCounter
        total={tasks.length}
        remaining={tasks.filter((t) => !t.completed).length}
      />

      {/* Form card */}
      <div style={{ background: '#fff', borderRadius: '12px', padding: '1.2rem 1.5rem', marginBottom: '1.5rem', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
        <h2 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '0.8rem', color: '#222' }}>Add New Task</h2>
        <TaskForm onAdd={handleAddTask} />
      </div>

      {/* Filter tabs */}
      <div style={{ display: 'flex', gap: '6px', marginBottom: '1rem' }}>
        {(['all', 'active', 'completed'] as Filter[]).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            style={{
              padding: '6px 16px',
              border: 'none',
              borderRadius: '20px',
              fontSize: '0.85rem',
              fontWeight: 500,
              cursor: 'pointer',
              background: filter === f ? '#5b9bd5' : 'transparent',
              color: filter === f ? '#fff' : '#666',
            }}
          >
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>

      {/* Task list */}
      <TaskList
        tasks={filteredTasks}
        onToggle={handleToggle}
        onDelete={handleDelete}
      />
    </div>
    </div>
  );
}

export default App;
