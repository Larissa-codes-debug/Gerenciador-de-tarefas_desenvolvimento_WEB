import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/useAuth';

export default function Tarefas() {
  const { usuario } = useAuth();
  const [tarefas, setTarefas] = useState([]);
  const [status, setStatus] = useState('');
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');

  useEffect(() => {
    let ativo = true;
    setCarregando(true);
    const params = status ? { status } : {};
    api.get('/tarefas', { params })
      .then(({ data }) => {
        if (ativo) setTarefas(Array.isArray(data.dados) ? data.dados : []);
      })
      .catch((error) => {
        if (ativo) setErro(error.response?.data?.mensagem || 'Não foi possível carregar as tarefas.');
      })
      .finally(() => {
        if (ativo) setCarregando(false);
      });
    return () => { ativo = false; };
  }, [status]);

  const podeCriar = ['ADMIN', 'GESTOR', 'SUPERVISOR'].includes(usuario?.perfil);

  return (
    <div className="content standalone">
      <header className="topbar">
        <div><Link to="/dashboard">← Dashboard</Link><h1>Tarefas</h1></div>
        {podeCriar && <Link className="primary" to="/tarefas/nova">+ Nova tarefa</Link>}
      </header>

      <div className="filters">
        <select aria-label="Filtrar por status" value={status} onChange={(event) => setStatus(event.target.value)}>
          <option value="">Todos os status</option>
          <option value="PENDENTE">Pendente</option>
          <option value="EM_ANDAMENTO">Em andamento</option>
          <option value="CONCLUIDA">Concluída</option>
          <option value="CANCELADA">Cancelada</option>
        </select>
      </div>

      {erro && <div className="alert error" role="alert">{erro}</div>}
      {carregando ? <p>Carregando tarefas...</p> : (
        <div className="table-wrap">
          <table>
            <thead><tr><th>Tarefa</th><th>Responsável</th><th>Status</th><th>Prioridade</th><th>Atendimento</th><th>Prazo</th></tr></thead>
            <tbody>
              {tarefas.length === 0 ? (
                <tr><td colSpan="6" className="empty-state">Nenhuma tarefa encontrada.</td></tr>
              ) : tarefas.map((tarefa) => (
                <tr key={tarefa.id}>
                  <td><Link to={`/tarefas/${tarefa.id}`}>{tarefa.titulo}</Link><small>{tarefa.area_nome || '-'}</small></td>
                  <td>{tarefa.responsavel_nome || '-'}</td>
                  <td><span className="status">{tarefa.atrasada ? 'ATRASADA' : tarefa.status}</span></td>
                  <td><span className={`priority-badge ${String(tarefa.prioridade).toLowerCase()}`}>{tarefa.prioridade}</span></td>
                  <td>{Number(tarefa.percentual_atendimento || 0)}%</td>
                  <td>{tarefa.prazo ? new Date(tarefa.prazo).toLocaleDateString('pt-BR') : '-'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
