import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/useAuth';

const mensagem = (e) => e.response?.data?.mensagem || 'Não foi possível salvar.';

export default function TarefaForm() {
  const nav = useNavigate();
  const { usuario } = useAuth();
  const [areas, setAreas] = useState([]);
  const [usuarios, setUsuarios] = useState([]);
  const [novaArea, setNovaArea] = useState('');
  const [erro, setErro] = useState('');
  const [f, setF] = useState({
    titulo: '', descricao: '', area_id: '', responsavel_id: '',
    prazo: '', custo_estimado: 0, prioridade: 'MEDIA'
  });

  useEffect(() => {
    api.get('/catalogos/areas').then(({ data }) => setAreas(data)).catch((e) => setErro(mensagem(e)));
    api.get('/usuarios').then(({ data }) => setUsuarios(data)).catch((e) => setErro(mensagem(e)));
  }, []);

  const alterar = (e) => setF({ ...f, [e.target.name]: e.target.value });

  const criarArea = async () => {
    setErro('');
    try {
      const { data } = await api.post('/catalogos/areas', { nome: novaArea.trim() });
      setAreas((lista) => [...lista, data]);
      setF((atual) => ({ ...atual, area_id: data.id }));
      setNovaArea('');
    } catch (e) {
      setErro(mensagem(e));
    }
  };

  const salvar = async (e) => {
    e.preventDefault();
    setErro('');
    try {
      await api.post('/tarefas', { ...f, prazo: new Date(f.prazo).toISOString() });
      nav('/tarefas');
    } catch (x) {
      setErro(mensagem(x));
    }
  };

  return (
    <div className="content standalone">
      <header className="topbar">
        <div>
          <Link to="/tarefas">← Tarefas</Link>
          <h1>Nova tarefa</h1>
        </div>
      </header>

      {erro && <div className="alert error">{erro}</div>}

      <form className="form-grid" onSubmit={salvar}>
        <label>Título
          <input name="titulo" value={f.titulo} onChange={alterar} required />
        </label>
        <label>Área
          <select name="area_id" value={f.area_id} onChange={alterar} required>
            <option value="">Selecione</option>
            {areas.filter((a) => a.ativo).map((a) => <option key={a.id} value={a.id}>{a.nome}</option>)}
          </select>
        </label>
        {usuario?.perfil === 'ADMIN' && (
          <label className="full">Nova área (se não estiver na lista)
            <input value={novaArea} onChange={(e) => setNovaArea(e.target.value)} />
            <button type="button" onClick={criarArea}>Adicionar área</button>
          </label>
        )}
        <label className="full">Descrição
          <textarea name="descricao" value={f.descricao} onChange={alterar} required />
        </label>
        <label>Responsável
          <select name="responsavel_id" value={f.responsavel_id} onChange={alterar} required>
            <option value="">Selecione</option>
            {usuarios.filter((u) => u.ativo).map((u) => <option key={u.id} value={u.id}>{u.nome}</option>)}
          </select>
        </label>
        <label>Prazo
          <input type="datetime-local" name="prazo" value={f.prazo} onChange={alterar} required />
        </label>
        <label>Prioridade
          <select name="prioridade" value={f.prioridade} onChange={alterar}>
            <option value="BAIXA">BAIXA</option>
            <option value="MEDIA">MEDIA</option>
            <option value="ALTA">ALTA</option>
          </select>
        </label>
        <label>Custo
          <input type="number" min="0" step="0.01" name="custo_estimado" value={f.custo_estimado} onChange={alterar} />
        </label>
        <button className="primary" type="submit">Criar</button>
      </form>
    </div>
  );
}
