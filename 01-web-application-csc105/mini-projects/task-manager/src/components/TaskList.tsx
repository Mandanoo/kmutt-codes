import type { Task } from '../types/task';
import TaskItem from './TaskItem';

type TaskListProps = {
    tasks: Task[];
    onToggle: (id: number) => void;
    onDelete: (id: number) => void;
};

function TaskList ({tasks, onToggle, onDelete }: TaskListProps){
    if(tasks.length === 0){
        return <p style={{ textAlign: 'center', color: '#999'}}>
            No tasks to show.
        </p>
    }

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {tasks.map((task) => (
                <TaskItem
                key={task.id}
                task={task}
                onToggle={onToggle}
                onDelete={onDelete}
            />
        ))}
        </div>
    );
}

export default TaskList;