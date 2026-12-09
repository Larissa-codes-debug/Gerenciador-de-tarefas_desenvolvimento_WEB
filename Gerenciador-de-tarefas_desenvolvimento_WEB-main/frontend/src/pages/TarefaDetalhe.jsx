import { useCallback, useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import api from '../services/api';

export default function TarefaDetalhe() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [tarefa, setTarefa] = useState(null);
  const [historico, setHistorico] = useState([]);
  const [observacao, setObservacao] = useState('');
  const [justificativa, setJustificativa] = useState('');
  const [erro, setErro] = useState('');
  const [carregando, setCarregando] = useState(true);
  const [salvando, setSalvando] = useState(false);

  const carregar = useCallback(async () => {
    const [tarefaResponse, historicoResponse] = await Promise.all([
      api.get(`/tarefas/${id}`),
      api.get(`/tarefas/${id}/historico`),
    ]);
    setTarefa(tarefaResponse.data);
    setHistorico(Array.isArray(historicoResponse.data) ? historicoResponse.data : []);
  }, [id]);

  useEffect(() => {
    let ativo = true;
    async function inicializar() {
      try {
        const tarefaResponse = await api.get(`/tarefas/${id}`);
        if (!ativo) return;
        setTarefa(tarefaResponse.data);
        const historicoResponse = await api.get(`/tarefas/${id}/historico`);
        if (ativo) setHistorico(Array.isArray(historicoResponse.data) ? historicoResponse.data : []);
      } catch (error) {
        if (ativo) setErro(error.response?.data?.mensagem || 'Não foi possível carregar a tarefa.');
      } finally {
        if (ativo) setCarregando(false);
      }
    }
    inicializar();
    return () => { ativo = false; };
  }, [id]);

  const atualizar = async (dados) => {
    setErro('');
    setSalvando(true);
    try {
      const { data } = await api.put(`/tarefas/${id}`, dados);
      setTarefa(data);
      const historicoResponse = await api.get(`/tarefas/${id}/historico`);
      setHistorico(historicoResponse.data);
    } catch (error) {
      setErro(error.response?.data?.mensagem || 'Não foi possível atualizar a tarefa.');
    } finally {
      setSalvando(false);
    }
  };

  const adicionarObservacao = async (event) => {
    event.preventDefault();
    if (!observacao.trim()) return;
    setErro('');
    try {
      await api.post(`/tarefas/${id}/observacoes`, { texto: observacao.trim() });
      setObservacao('');
      await carregar();
    } catch (error) {
      setErro(error.response?.data?.mensagem || 'Não foi possível registrar a observação.');
    }
  };

  const registrarJustificativa = async (event) => {
    event.preventDefault();
    if (!justificativa.trim()) return;
    setErro('');
    try {
      await api.post(`/tarefas/${id}/justificativas`, {
        motivo: justificativa.trim(),
        percentual: Number(tarefa.percentual_atendimento || 0),
      });
      setJustificativa('');
      await carregar();
    } catch (error) {
      setErro(error.response?.data?.mensagem || 'Não foi possível registrar a justificativa.');
    }
  };

  const cancelar = async () => {
    if (!window.confirm('Deseja realmente cancelar esta tarefa?')) return;
    setErro('');
    try {
      await api.delete(`/tarefas/${id}`);
      navigate('/tarefas', { replace: true });
    } catch (error) {
      setErro(error.response?.data?.mensagem || 'Não foi possível cancelar a tarefa.');
    }
  };

  if (carregando) return <div className="content">Carregando tarefa...</div>;
  if (!tarefa) return <div className="content"><div className="alert error">{erro || 'Tarefa não encontrada.'}</div><Link to="/tarefas">Voltar</Link></div>;

  return (
    <div className="content standalone">
      <header className="topbar">
        <div><Link to="/tarefas">← Voltar às tarefas</Link><h1>{tarefa.titulo}</h1></div>
      </header>

      {erro && <div className="alert error" role="alert">{erro}</div>}

      <div className="detail-head">
        <div><p>{tarefa.descricao || 'Sem descrição.'}</p></div>
        <span className="status">{tarefa.atrasada ? 'ATRASADA' : tarefa.status}</span>
      </div>

      <div className="detail-grid">
        <div className="info"><span>Responsável</span><strong>{tarefa.responsavel_nome || '-'}</strong></div>
        <div className="info"><span>Área</span><strong>{tarefa.area_nome || '-'}</strong></div>
        <div className="info"><span>Setor</span><strong>{tarefa.setor_nome || '-'}</strong></div>
        <div className="info"><span>Prazo</span><strong>{new Date(tarefa.prazo).toLocaleString('pt-BR')}</strong></div>
        <div className="info"><span>Prioridade</span><strong>{tarefa.prioridade}</strong></div>
        <div className="info"><span>Atendimento</span><strong>{Number(tarefa.percentual_atendimento || 0)}%</strong></div>
        <div className="info"><span>Custo estimado</span><strong>{Number(tarefa.custo_estimado || 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</strong></div>
      </div>

      <section className="actions">
        <button className="primary" disabled={salvando || tarefa.status === 'CONCLUIDA' || tarefa.status === 'CANCELADA'} onClick={() => atualizar({ status: 'EM_ANDAMENTO', percentual_atendimento: Math.max(1, Number(tarefa.percentual_atendimento || 0)) })}>Iniciar</button>
        <button className="primary" disabled={salvando || tarefa.status === 'CONCLUIDA' || tarefa.status === 'CANCELADA'} onClick={() => atualizar({ status: 'CONCLUIDA', percentual_atendimento: 100 })}>Concluir</button>
        <button className="danger" disabled={salvando || tarefa.status === 'CONCLUIDA' || tarefa.status === 'CANCELADA'} onClick={cancelar}>Cancelar</button>
      </section>

      <section className="panel">
        <h3>Observação</h3>
        <form onSubmit={adicionarObservacao}>
          <textarea value={observacao} onChange={(event) => setObservacao(event.target.value)} maxLength={5000} required placeholder="Digite uma observação..." />
          <button className="secondary" type="submit">Adicionar observação</button>
        </form>

        <h3>Justificativa</h3>
        <form onSubmit={registrarJustificativa}>
          <textarea value={justificativa} onChange={(event) => setJustificativa(event.target.value)} maxLength={5000} required placeholder="Digite uma justificativa..." />
          <button className="secondary" type="submit">Registrar justificativa</button>
        </form>
      </section>

      <section className="panel">
        <h3>Histórico</h3>
        {historico.length === 0 ? <p>Nenhum registro no histórico.</p> : historico.map((item) => (
          <div className="history" key={item._id}>
            <b>{item.acao}</b>
            <span>{item.valorAnterior || '-'} → {item.valorNovo || '-'}</span>
            <small>{item.createdAt ? new Date(item.createdAt).toLocaleString('pt-BR') : '-'}</small>
          </div>
        ))}
      </section>
    </div>
  );
}
