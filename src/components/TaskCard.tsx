import { Task } from '../types';

interface TaskCardProps {
  task: Task;
  onToggleComplete: (taskId: string) => void;
}

const priorityClassMap: Record<Task['priority'], string> = {
  Low: 'priority-low',
  Medium: 'priority-medium',
  High: 'priority-high'
};

export function TaskCard({ task, onToggleComplete }: TaskCardProps) {
  return (
    <article className={`task-card ${task.completed ? 'is-complete' : ''}`}>
      <header className="task-card__header">
        <span className={`priority-chip ${priorityClassMap[task.priority]}`}>{task.priority}</span>
        <time dateTime={task.createdAt}>{task.createdAt}</time>
      </header>

      <h3>{task.title}</h3>
      <p>{task.description}</p>

      <button type="button" onClick={() => onToggleComplete(task.id)}>
        {task.completed ? 'Reabrir tarefa' : 'Marcar como concluída'}
      </button>
    </article>
  );
}
