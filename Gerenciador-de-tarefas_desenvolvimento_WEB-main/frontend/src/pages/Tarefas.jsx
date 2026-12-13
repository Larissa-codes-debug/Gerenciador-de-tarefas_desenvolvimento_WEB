import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/useAuth';

export default function Tarefas() {
  const { usuario } = useAuth();
  const [tarefas, setTarefas] = useState([]);
  const [status, setStatus] = useState('');
  const [prioridade, setPrioridade] = useState('');
  const [erro, setErro] = useState('');

  useEffect(() => {
    api.get('/tarefas', { params: { limit: 100, status: status || undefined, prioridade: prioridade || undefined } })
      .then(({ data }) => { setTarefas(data.dados); setErro(''); })
      .catch((e) => setErro(e.response?.data?.mensagem || 'Erro ao carregar tarefas.'));
  }, [status, prioridade]);

  return (
    <div className="content standalone">
      <header className="topbar">
        <div>
          <Link to="/dashboard">← Dashboard</Link>
          <h1>Tarefas</h1>
        </div>
        {usuario?.perfil !== 'USUARIO' && <Link className="primary" to="/tarefas/nova">+ Nova tarefa</Link>}
      </header>

      {erro && <div className="alert error">{erro}</div>}

      <div className="filters">
        <select value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="">Todos os status</option>
          <option value="PENDENTE">Pendente</option>
          <option value="EM_ANDAMENTO">Em andamento</option>
          <option value="CONCLUIDA">Concluída</option>
          <option value="CANCELADA">Cancelada</option>
        </select>
        <select value={prioridade} onChange={(e) => setPrioridade(e.target.value)}>
          <option value="">Todas as prioridades</option>
          <option value="ALTA">Alta</option>
          <option value="MEDIA">Média</option>
          <option value="BAIXA">Baixa</option>
        </select>
      </div>

      <div className="table-wrap">
        <table>
          <thead>
            <tr><th>Tarefa</th><th>Responsável</th><th>Status</th><th>Prioridade</th><th>%</th><th>Prazo</th></tr>
          </thead>
          <tbody>
            {tarefas.length === 0 && (
              <tr><td colSpan="6" style={{ textAlign: 'center' }}>Nenhuma tarefa encontrada.</td></tr>
            )}
            {tarefas.map((t) => (
              <tr key={t.id}>
                <td><Link to={`/tarefas/${t.id}`}>{t.titulo}</Link><small>{t.area_nome}</small></td>
                <td>{t.responsavel_nome}</td>
                <td><span className="status">{t.atrasada ? 'ATRASADA' : t.status}</span></td>
                <td><span className={`priority-badge ${t.prioridade.toLowerCase()}`}>{t.prioridade}</span></td>
                <td>{Number(t.percentual_atendimento)}%</td>
                <td>{new Date(t.prazo).toLocaleDateString('pt-BR')}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
