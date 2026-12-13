import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import api from '../services/api';

const mensagem = (e) => e.response?.data?.mensagem || 'Não foi possível concluir a operação.';

export default function TarefaDetalhe() {
  const { id } = useParams();
  const [t, setT] = useState(null);
  const [historico, setHistorico] = useState([]);
  const [status, setStatus] = useState('');
  const [percentual, setPercentual] = useState(0);
  const [observacao, setObservacao] = useState('');
  const [motivo, setMotivo] = useState('');
  const [aviso, setAviso] = useState('');
  const [erro, setErro] = useState('');

  const carregar = async () => {
    const { data } = await api.get(`/tarefas/${id}`);
    setT(data);
    setStatus(data.status);
    setPercentual(Number(data.percentual_atendimento));
    const h = await api.get(`/tarefas/${id}/historico`);
    setHistorico(h.data);
  };

  useEffect(() => {
    carregar().catch((e) => setErro(mensagem(e)));
  }, [id]);

  const executar = async (acao, sucesso) => {
    setErro('');
    setAviso('');
    try {
      await acao();
      await carregar();
      setAviso(sucesso);
    } catch (e) {
      setErro(mensagem(e));
    }
  };

  const salvar = () => executar(
    () => api.put(`/tarefas/${id}`, { status, percentual_atendimento: Number(percentual) }),
    'Tarefa atualizada.'
  );

  const enviarObservacao = () => executar(async () => {
    await api.post(`/tarefas/${id}/observacoes`, { texto: observacao });
    setObservacao('');
  }, 'Observação registrada.');

  const enviarJustificativa = () => executar(async () => {
    await api.post(`/tarefas/${id}/justificativas`, { motivo });
    setMotivo('');
  }, 'Justificativa registrada.');

  return (
    <div className="content standalone">
      <header className="topbar">
        <div>
          <Link to="/tarefas">← Tarefas</Link>
          <h1>{t?.titulo || 'Detalhes da tarefa'}</h1>
        </div>
      </header>

      {erro && <div className="alert error">{erro}</div>}
      {aviso && <p>{aviso}</p>}

      {t && (
        <>
          <p>{t.descricao}</p>
          <p>Área: {t.area_nome} | Responsável: {t.responsavel_nome} | Prioridade: {t.prioridade} | Prazo: {new Date(t.prazo).toLocaleString('pt-BR')}</p>

          <div className="form-grid">
            <label>Status
              <select value={status} onChange={(e) => {
                setStatus(e.target.value);
                if (e.target.value === 'CONCLUIDA') setPercentual(100);
              }}>
                <option value="PENDENTE">Pendente</option>
                <option value="EM_ANDAMENTO">Em andamento</option>
                <option value="CONCLUIDA">Concluída</option>
                <option value="CANCELADA">Cancelada</option>
              </select>
            </label>
            <label>Percentual
              <input type="number" min="0" max="100" value={percentual} onChange={(e) => setPercentual(e.target.value)} />
            </label>
            <button className="primary" type="button" onClick={salvar}>Salvar</button>

            <label className="full">Observação
              <textarea value={observacao} onChange={(e) => setObservacao(e.target.value)} />
              <button type="button" onClick={enviarObservacao}>Adicionar observação</button>
            </label>
            <label className="full">Justificativa (atendimento abaixo de 100%)
              <textarea value={motivo} onChange={(e) => setMotivo(e.target.value)} />
              <button type="button" onClick={enviarJustificativa}>Registrar justificativa</button>
            </label>
          </div>

          <h2>Histórico</h2>
          <div className="table-wrap">
            <table>
              <thead><tr><th>Data</th><th>Ação</th><th>Antes</th><th>Depois</th></tr></thead>
              <tbody>
                {historico.map((h) => (
                  <tr key={h._id}>
                    <td>{new Date(h.createdAt).toLocaleString('pt-BR')}</td>
                    <td>{h.acao}</td>
                    <td>{h.valorAnterior || '-'}</td>
                    <td>{h.valorNovo || '-'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
}
