import { type FormEvent, useMemo, useState } from 'react';
import { initialTasks } from './data';
import { TaskCard } from './components/TaskCard';
import { Priority, Task } from './types';
import './styles.css';

const defaultForm = {
  title: '',
  description: '',
  priority: 'Medium' as Priority
};

export default function App() {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [form, setForm] = useState(defaultForm);

  const metrics = useMemo(() => {
    const total = tasks.length;
    const completed = tasks.filter((task) => task.completed).length;
    const pending = total - completed;

    return { total, completed, pending };
  }, [tasks]);

  const handleToggleTask = (taskId: string) => {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === taskId ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const handleCreateTask = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!form.title.trim() || !form.description.trim()) {
      return;
    }

    const newTask: Task = {
      id: crypto.randomUUID(),
      title: form.title.trim(),
      description: form.description.trim(),
      priority: form.priority,
      completed: false,
      createdAt: new Date().toISOString().slice(0, 10)
    };

    setTasks((currentTasks) => [newTask, ...currentTasks]);
    setForm(defaultForm);
  };

  return (
    <div className="app-shell">
      <header className="topbar">
        <div>
          <p className="eyebrow">Execution board</p>
          <h1>Blueprint Sprint Planner</h1>
        </div>
        <div className="stats-grid" aria-label="Métricas de tarefas">
          <div>
            <span>Total</span>
            <strong>{metrics.total}</strong>
          </div>
          <div>
            <span>Concluídas</span>
            <strong>{metrics.completed}</strong>
          </div>
          <div>
            <span>Pendentes</span>
            <strong>{metrics.pending}</strong>
          </div>
        </div>
      </header>

      <main className="content-grid">
        <section className="card">
          <h2>Nova tarefa</h2>
          <form className="task-form" onSubmit={handleCreateTask}>
            <label>
              Título
              <input
                value={form.title}
                onChange={(event) =>
                  setForm((current) => ({ ...current, title: event.target.value }))
                }
                placeholder="Ex: Integrar pagamentos"
              />
            </label>

            <label>
              Descrição
              <textarea
                value={form.description}
                onChange={(event) =>
                  setForm((current) => ({ ...current, description: event.target.value }))
                }
                placeholder="Detalha o objetivo da tarefa"
                rows={4}
              />
            </label>

            <label>
              Prioridade
              <select
                value={form.priority}
                onChange={(event) =>
                  setForm((current) => ({
                    ...current,
                    priority: event.target.value as Priority
                  }))
                }
              >
                <option value="Low">Baixa</option>
                <option value="Medium">Média</option>
                <option value="High">Alta</option>
              </select>
            </label>

            <button type="submit">Adicionar tarefa</button>
          </form>
        </section>

        <section className="task-list-wrapper">
          <div className="section-header">
            <h2>Backlog</h2>
            <p>{metrics.pending} tarefas ativas</p>
          </div>

          <div className="task-list">
            {tasks.map((task) => (
              <TaskCard key={task.id} task={task} onToggleComplete={handleToggleTask} />
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
