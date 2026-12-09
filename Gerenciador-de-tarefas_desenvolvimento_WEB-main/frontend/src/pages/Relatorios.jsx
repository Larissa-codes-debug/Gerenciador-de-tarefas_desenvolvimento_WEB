import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';

const filtrosIniciais = {
  funcionario_id: '',
  area_id: '',
  setor_id: '',
  status: '',
  prioridade: '',
};

export default function Relatorios() {
  const [filtros, setFiltros] = useState(filtrosIniciais);
  const [registros, setRegistros] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');

  useEffect(() => {
    let ativo = true;
    setCarregando(true);
    setErro('');

    const params = Object.fromEntries(
      Object.entries(filtros).filter(([, valor]) => valor !== '')
    );

    api.get('/dashboard/relatorio', { params })
      .then(({ data }) => {
        if (ativo) setRegistros(Array.isArray(data) ? data : []);
      })
      .catch((error) => {
        if (ativo) setErro(error.response?.data?.mensagem || 'Não foi possível carregar o relatório.');
      })
      .finally(() => {
        if (ativo) setCarregando(false);
      });

    return () => { ativo = false; };
  }, [filtros]);

  const estatisticas = useMemo(() => ({
    total: registros.length,
    concluidas: registros.filter((item) => item.status === 'CONCLUIDA').length,
    andamento: registros.filter((item) => item.status === 'EM_ANDAMENTO').length,
    pendentes: registros.filter((item) => item.status === 'PENDENTE').length,
  }), [registros]);

  const alterarFiltro = (campo, valor) => {
    setFiltros((atuais) => ({ ...atuais, [campo]: valor }));
  };

  return (
    <div className="content standalone">
      <div className="topbar">
        <div>
          <Link to="/dashboard">← Dashboard</Link>
          <h1>Relatórios</h1>
        </div>
      </div>

      <p className="reports-description">Consulte e analise as atividades da equipe.</p>

      <section className="filters reports-filters">
        <div className="reports-section-header">
          <h2>Filtros de análise</h2>
          <span>Refine os resultados do relatório</span>
        </div>

        <div className="reports-filter-grid">
          <input
            aria-label="ID do responsável"
            placeholder="ID do responsável"
            value={filtros.funcionario_id}
            onChange={(event) => alterarFiltro('funcionario_id', event.target.value)}
          />
          <input
            aria-label="ID da área"
            placeholder="ID da área"
            value={filtros.area_id}
            onChange={(event) => alterarFiltro('area_id', event.target.value)}
          />
          <input
            aria-label="ID do setor"
            placeholder="ID do setor"
            value={filtros.setor_id}
            onChange={(event) => alterarFiltro('setor_id', event.target.value)}
          />
          <select aria-label="Status" value={filtros.status} onChange={(event) => alterarFiltro('status', event.target.value)}>
            <option value="">Todos os status</option>
            <option value="PENDENTE">Pendente</option>
            <option value="EM_ANDAMENTO">Em andamento</option>
            <option value="CONCLUIDA">Concluída</option>
            <option value="CANCELADA">Cancelada</option>
          </select>
          <select aria-label="Prioridade" value={filtros.prioridade} onChange={(event) => alterarFiltro('prioridade', event.target.value)}>
            <option value="">Todas as prioridades</option>
            <option value="ALTA">Alta</option>
            <option value="MEDIA">Média</option>
            <option value="BAIXA">Baixa</option>
          </select>
        </div>

        <button className="secondary reports-clear" type="button" onClick={() => setFiltros(filtrosIniciais)}>
          Limpar filtros
        </button>
      </section>

      {erro && <div className="alert error" role="alert">{erro}</div>}

      <section className="reports-stats">
        <div className="stat-card"><strong>{estatisticas.total}</strong><span>Tarefas analisadas</span></div>
        <div className="stat-card"><strong>{estatisticas.concluidas}</strong><span>Concluídas</span></div>
        <div className="stat-card"><strong>{estatisticas.andamento}</strong><span>Em andamento</span></div>
        <div className="stat-card"><strong>{estatisticas.pendentes}</strong><span>Pendentes</span></div>
      </section>

      <section className="reports-results">
        <div className="reports-section-header">
          <h2>Atividades registradas</h2>
          <span>{registros.length} tarefa(s)</span>
        </div>

        {carregando ? <p>Carregando relatório...</p> : (
          <div className="table-wrap">
            <table>
              <thead>
                <tr><th>Tarefa</th><th>Funcionário</th><th>Área</th><th>Setor</th><th>Status</th><th>Prioridade</th><th>Atendimento</th></tr>
              </thead>
              <tbody>
                {registros.length === 0 ? (
                  <tr><td colSpan="7" className="empty-state">Nenhuma tarefa encontrada.</td></tr>
                ) : registros.map((item) => (
                  <tr key={item.id}>
                    <td>{item.titulo}</td>
                    <td>{item.responsavel || '-'}</td>
                    <td>{item.area || '-'}</td>
                    <td>{item.setor || '-'}</td>
                    <td>{item.status}</td>
                    <td>{item.prioridade}</td>
                    <td>{Number(item.percentual_atendimento || 0)}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
