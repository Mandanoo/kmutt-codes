import type { Task } from '../types/task';

type TaskItemProps = {
  task: Task;
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
};

function TaskItem({ task, onToggle, onDelete }: TaskItemProps) {
  // TODO: Display task title, priority, completion status
  // TODO: Call onToggle(task.id) when clicked
  // TODO: Call onDelete(task.id) when delete button clicked
  // Hint: Use e.stopPropagation() on delete button to prevent triggering onToggle
  const priorityColor: Record<string, string> = {
    high: '#e74c3c',
    medium: '#f0c040',
    low: '#27ae60',
  };

  return (
    <div
      onClick={() => onToggle(task.id)}
      style={{
        display: 'flex',
        alignItems: 'center',
        background: '#fff',
        borderRadius: '10px',
        padding: '14px 16px',
        cursor: 'pointer',
        boxShadow: '0 1px 4px rgba(0,0,0,0.05)',
        borderLeft: `4px solid ${priorityColor[task.priority]}`,
        opacity: task.completed ? 0.75 : 1,
      }}
    >
      <span style={{ marginRight: '12px', fontSize: '0.8rem' }}>
        {task.completed ? '●' : '○'}
      </span>

      <span style={{ flex: 1, fontSize: '0.95rem', color: '#333', textDecoration: task.completed ? 'line-through' : 'none' }}>
        {task.title}
      </span>

      <span style={{ display: 'flex', alignItems: 'center', gap: '5px', marginRight: '12px', fontSize: '0.82rem', color: '#555' }}>
        <span style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: priorityColor[task.priority], display: 'inline-block' }} />
        {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}
      </span>

      <button
        onClick={(e) => { e.stopPropagation(); onDelete(task.id); }}
        style={{
          padding: '5px 14px',
          background: '#e74c3c',
          color: '#fff',
          border: 'none',
          borderRadius: '6px',
          fontSize: '0.8rem',
          fontWeight: 600,
          cursor: 'pointer',
        }}
      >
        Delete
      </button>
    </div>
  );
}

export default TaskItem;