import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';

describe('App', () => {
  it('creates a new task and displays it in backlog', async () => {
    render(<App />);

    const user = userEvent.setup();
    await user.type(screen.getByLabelText('Título'), 'Configurar CI');
    await user.type(screen.getByLabelText('Descrição'), 'Adicionar pipeline com lint e testes');
    await user.selectOptions(screen.getByLabelText('Prioridade'), 'High');
    await user.click(screen.getByRole('button', { name: 'Adicionar tarefa' }));

    expect(screen.getByText('Configurar CI')).toBeInTheDocument();
    expect(screen.getByText('Adicionar pipeline com lint e testes')).toBeInTheDocument();
  });
});
