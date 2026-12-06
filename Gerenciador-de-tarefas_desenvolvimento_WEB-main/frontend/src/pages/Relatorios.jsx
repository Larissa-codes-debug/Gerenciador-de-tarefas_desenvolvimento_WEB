import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';

const dados = [
  { funcionario: 'Ana Souza', area: 'Tecnologia', setor: 'Desenvolvimento', funcao: 'Desenvolvedora', equipe: 'Equipe A', status: 'Concluída', prioridade: 'Alta', tarefas: 18 },
  { funcionario: 'Carlos Lima', area: 'Administrativo', setor: 'Financeiro', funcao: 'Analista', equipe: 'Equipe B', status: 'Em andamento', prioridade: 'Média', tarefas: 12 },
  { funcionario: 'Mariana Alves', area: 'Tecnologia', setor: 'Desenvolvimento', funcao: 'Desenvolvedora', equipe: 'Equipe A', status: 'Pendente', prioridade: 'Alta', tarefas: 9 },
  { funcionario: 'João Santos', area: 'Comercial', setor: 'Vendas', funcao: 'Vendedor', equipe: 'Equipe C', status: 'Concluída', prioridade: 'Baixa', tarefas: 21 },
  { funcionario: 'Pedro Oliveira', area: 'Administrativo', setor: 'RH', funcao: 'Analista', equipe: 'Equipe B', status: 'Em andamento', prioridade: 'Média', tarefas: 15 },
];

function Relatorios() {
  const [filtros, setFiltros] = useState({
    funcionario: '',
    area: '',
    setor: '',
    funcao: '',
    equipe: '',
    status: '',
    prioridade: '',
    periodo: 'mensal',
  });

  const alterarFiltro = (campo, valor) => {
    setFiltros({ ...filtros, [campo]: valor });
  };

  const resultados = useMemo(() => {
    return dados.filter((item) =>
      (!filtros.funcionario || item.funcionario === filtros.funcionario) &&
      (!filtros.area || item.area === filtros.area) &&
      (!filtros.setor || item.setor === filtros.setor) &&
      (!filtros.funcao || item.funcao === filtros.funcao) &&
      (!filtros.equipe || item.equipe === filtros.equipe) &&
      (!filtros.status || item.status === filtros.status) &&
      (!filtros.prioridade || item.prioridade === filtros.prioridade)
    );
  }, [filtros]);

  const totalTarefas = resultados.reduce((total, item) => total + item.tarefas, 0);
  const concluidas = resultados.filter((item) => item.status === 'Concluída').length;
  const andamento = resultados.filter((item) => item.status === 'Em andamento').length;
  const pendentes = resultados.filter((item) => item.status === 'Pendente').length;

  const limparFiltros = () => {
    setFiltros({
      funcionario: '',
      area: '',
      setor: '',
      funcao: '',
      equipe: '',
      status: '',
      prioridade: '',
      periodo: 'mensal',
    });
  };

  return (
    <div className="content standalone">

      <div className="topbar">
        <div>
          <Link to="/dashboard">← Dashboard</Link>
          <h1>Relatórios</h1>
        </div>
      </div>

      <p className="reports-description">
        Consulte e analise as atividades da equipe.
      </p>

      <section className="filters reports-filters">
        <div className="reports-section-header">
          <h2>Filtros de análise</h2>
          <span>Refine os resultados do relatório</span>
        </div>

        <div className="reports-filter-grid">

          <select value={filtros.funcionario} onChange={(e) => alterarFiltro('funcionario', e.target.value)}>
            <option value="">Funcionário</option>
            <option>Ana Souza</option>
            <option>Carlos Lima</option>
            <option>Mariana Alves</option>
            <option>João Santos</option>
            <option>Pedro Oliveira</option>
          </select>

          <select value={filtros.area} onChange={(e) => alterarFiltro('area', e.target.value)}>
            <option value="">Área</option>
            <option>Tecnologia</option>
            <option>Administrativo</option>
            <option>Comercial</option>
          </select>

          <select value={filtros.setor} onChange={(e) => alterarFiltro('setor', e.target.value)}>
            <option value="">Setor</option>
            <option>Desenvolvimento</option>
            <option>Financeiro</option>
            <option>Vendas</option>
            <option>RH</option>
          </select>

          <select value={filtros.funcao} onChange={(e) => alterarFiltro('funcao', e.target.value)}>
            <option value="">Função</option>
            <option>Desenvolvedora</option>
            <option>Analista</option>
            <option>Vendedor</option>
          </select>

          <select value={filtros.equipe} onChange={(e) => alterarFiltro('equipe', e.target.value)}>
            <option value="">Equipe</option>
            <option>Equipe A</option>
            <option>Equipe B</option>
            <option>Equipe C</option>
          </select>

          <select value={filtros.status} onChange={(e) => alterarFiltro('status', e.target.value)}>
            <option value="">Status</option>
            <option>Concluída</option>
            <option>Em andamento</option>
            <option>Pendente</option>
          </select>

          <select value={filtros.prioridade} onChange={(e) => alterarFiltro('prioridade', e.target.value)}>
            <option value="">Prioridade</option>
            <option>Alta</option>
            <option>Média</option>
            <option>Baixa</option>
          </select>

          <select value={filtros.periodo} onChange={(e) => alterarFiltro('periodo', e.target.value)}>
            <option value="diario">Diário</option>
            <option value="semanal">Semanal</option>
            <option value="mensal">Mensal</option>
            <option value="anual">Anual</option>
          </select>

        </div>

        <button className="secondary reports-clear" onClick={limparFiltros}>
          Limpar filtros
        </button>
      </section>

      <section className="reports-stats">

        <div className="stat-card">
          <strong>{totalTarefas}</strong>
          <span>Tarefas analisadas</span>
        </div>

        <div className="stat-card">
          <strong>{concluidas}</strong>
          <span>Concluídas</span>
        </div>

        <div className="stat-card">
          <strong>{andamento}</strong>
          <span>Em andamento</span>
        </div>

        <div className="stat-card">
          <strong>{pendentes}</strong>
          <span>Pendentes</span>
        </div>

      </section>

      <section className="reports-results">

        <div className="reports-section-header">
          <h2>Desempenho por funcionário</h2>
          <span>{resultados.length} funcionário(s) encontrado(s)</span>
        </div>

        {resultados.length === 0 ? (
          <p className="reports-empty">
            Nenhum resultado encontrado para os filtros selecionados.
          </p>
        ) : (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Funcionário</th>
                  <th>Área</th>
                  <th>Equipe</th>
                  <th>Status</th>
                  <th>Prioridade</th>
                  <th>Tarefas</th>
                </tr>
              </thead>

              <tbody>
                {resultados.map((item) => (
                  <tr key={item.funcionario}>
                    <td>{item.funcionario}</td>
                    <td>{item.area}</td>
                    <td>{item.equipe}</td>
                    <td>{item.status}</td>
                    <td>{item.prioridade}</td>
                    <td>{item.tarefas}</td>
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

export default Relatorios;
