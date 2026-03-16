import { Task } from './types';

export const initialTasks: Task[] = [
  {
    id: '1',
    title: 'Definir MVP do produto',
    description: 'Mapear as funcionalidades centrais para a versão inicial.',
    priority: 'High',
    completed: false,
    createdAt: '2026-03-16'
  },
  {
    id: '2',
    title: 'Criar wireframes mobile e desktop',
    description: 'Validar usabilidade e fluxos com equipa.',
    priority: 'Medium',
    completed: false,
    createdAt: '2026-03-16'
  },
  {
    id: '3',
    title: 'Implementar autenticação',
    description: 'Configurar login e proteção de rotas da aplicação.',
    priority: 'High',
    completed: true,
    createdAt: '2026-03-15'
  }
];
