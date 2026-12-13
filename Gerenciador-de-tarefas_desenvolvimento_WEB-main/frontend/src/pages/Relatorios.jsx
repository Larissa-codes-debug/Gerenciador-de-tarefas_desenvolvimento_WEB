import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';

export default function Relatorios() {
  const [linhas, setLinhas] = useState([]);
  const [filtros, setFiltros] = useState({ status: '', prioridade: '', data_inicio: '', data_fim: '' });
  const [erro, setErro] = useState('');

  useEffect(() => {
    const params = Object.fromEntries(Object.entries(filtros).filter(([, v]) => v));
    api.get('/dashboard/relatorio', { params })
      .then(({ data }) => { setLinhas(data); setErro(''); })
      .catch((e) => { setLinhas([]); setErro(e.response?.data?.mensagem || 'Erro ao gerar o relatório.'); });
  }, [filtros]);

  const alterar = (e) => setFiltros({ ...filtros, [e.target.name]: e.target.value });

  const funcionarios = {};
  linhas.forEach((l) => {
    const f = funcionarios[l.responsavel] || { total: 0, concluidas: 0, soma: 0 };
    f.total += 1;
    f.concluidas += l.status === 'CONCLUIDA' ? 1 : 0;
    f.soma += Number(l.percentual_atendimento);
    funcionarios[l.responsavel] = f;
  });

  return (
    <div className="content standalone">
      <header className="topbar">
        <div>
          <Link to="/dashboard">← Dashboard</Link>
          <h1>Relatórios</h1>
        </div>
      </header>

      {erro && <div className="alert error">{erro}</div>}

      <div className="filters">
        <select name="status" value={filtros.status} onChange={alterar}>
          <option value="">Todos os status</option>
          <option value="PENDENTE">Pendente</option>
          <option value="EM_ANDAMENTO">Em andamento</option>
          <option value="CONCLUIDA">Concluída</option>
          <option value="CANCELADA">Cancelada</option>
        </select>
        <select name="prioridade" value={filtros.prioridade} onChange={alterar}>
          <option value="">Todas as prioridades</option>
          <option value="ALTA">Alta</option>
          <option value="MEDIA">Média</option>
          <option value="BAIXA">Baixa</option>
        </select>
        <label>De <input type="date" name="data_inicio" value={filtros.data_inicio} onChange={alterar} /></label>
        <label>Até <input type="date" name="data_fim" value={filtros.data_fim} onChange={alterar} /></label>
      </div>

      <h2>Desempenho por funcionário</h2>
      <div className="table-wrap">
        <table>
          <thead><tr><th>Funcionário</th><th>Tarefas</th><th>Concluídas</th><th>Atendimento médio</th></tr></thead>
          <tbody>
            {Object.entries(funcionarios).map(([nome, f]) => (
              <tr key={nome}><td>{nome}</td><td>{f.total}</td><td>{f.concluidas}</td><td>{Math.round(f.soma / f.total)}%</td></tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2>Tarefas ({linhas.length})</h2>
      <div className="table-wrap">
        <table>
          <thead><tr><th>Tarefa</th><th>Área</th><th>Responsável</th><th>Status</th><th>Prazo</th></tr></thead>
          <tbody>
            {linhas.map((l) => (
              <tr key={l.id}>
                <td><Link to={`/tarefas/${l.id}`}>{l.titulo}</Link></td>
                <td>{l.area}</td>
                <td>{l.responsavel}</td>
                <td>{l.status}</td>
                <td>{new Date(l.prazo).toLocaleDateString('pt-BR')}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
