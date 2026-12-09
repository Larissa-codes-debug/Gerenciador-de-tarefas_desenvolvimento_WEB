import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../services/api';

const formularioInicial = {
  titulo: '',
  descricao: '',
  area_id: '',
  setor_id: '',
  responsavel_id: '',
  prazo: '',
  custo_estimado: '0',
  prioridade: 'MEDIA',
};

export default function TarefaForm() {
  const navigate = useNavigate();
  const [formulario, setFormulario] = useState(formularioInicial);
  const [areas, setAreas] = useState([]);
  const [setores, setSetores] = useState([]);
  const [usuarios, setUsuarios] = useState([]);
  const [erro, setErro] = useState('');
  const [salvando, setSalvando] = useState(false);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    let ativo = true;
    Promise.all([
      api.get('/catalogos/areas'),
      api.get('/catalogos/setores'),
      api.get('/usuarios'),
    ]).then(([areasResponse, setoresResponse, usuariosResponse]) => {
      if (!ativo) return;
      setAreas(areasResponse.data.filter((item) => item.ativo !== false));
      setSetores(setoresResponse.data.filter((item) => item.ativo !== false));
      setUsuarios(usuariosResponse.data.filter((item) => item.ativo));
    }).catch((error) => {
      if (ativo) setErro(error.response?.data?.mensagem || 'Não foi possível carregar os dados do formulário.');
    }).finally(() => {
      if (ativo) setCarregando(false);
    });
    return () => { ativo = false; };
  }, []);

  const alterarCampo = (event) => {
    const { name, value } = event.target;
    setFormulario((atual) => ({
      ...atual,
      [name]: value,
      ...(name === 'area_id' ? { setor_id: '' } : {}),
    }));
  };

  const setoresDaArea = setores.filter((setor) => !formulario.area_id || setor.area_id === formulario.area_id);

  const salvar = async (event) => {
    event.preventDefault();
    setErro('');

    if (!formulario.titulo.trim() || !formulario.descricao.trim() ||
        !formulario.area_id || !formulario.responsavel_id || !formulario.prazo) {
      setErro('Preencha todos os campos obrigatórios.');
      return;
    }

    const prazo = new Date(formulario.prazo);
    if (Number.isNaN(prazo.getTime()) || prazo <= new Date()) {
      setErro('Informe um prazo futuro válido.');
      return;
    }

    setSalvando(true);
    try {
      const payload = {
        ...formulario,
        titulo: formulario.titulo.trim(),
        descricao: formulario.descricao.trim(),
        custo_estimado: Number(formulario.custo_estimado),
        setor_id: formulario.setor_id || null,
        prazo: prazo.toISOString(),
      };
      const { data } = await api.post('/tarefas', payload);
      navigate(`/tarefas/${data.id}`, { replace: true });
    } catch (error) {
      setErro(error.response?.data?.mensagem || 'Não foi possível criar a tarefa.');
    } finally {
      setSalvando(false);
    }
  };

  return (
    <div className="content standalone">
      <header className="topbar"><div><Link to="/tarefas">← Tarefas</Link><h1>Nova tarefa</h1></div></header>
      {erro && <div className="alert error" role="alert">{erro}</div>}
      {carregando ? <p>Carregando opções...</p> : (
        <form className="form-grid" onSubmit={salvar}>
          <label>Título<input name="titulo" value={formulario.titulo} onChange={alterarCampo} maxLength={255} required /></label>
          <label>Área<select name="area_id" value={formulario.area_id} onChange={alterarCampo} required><option value="">Selecione</option>{areas.map((area) => <option key={area.id} value={area.id}>{area.nome}</option>)}</select></label>
          <label className="full">Descrição<textarea name="descricao" value={formulario.descricao} onChange={alterarCampo} maxLength={10000} required /></label>
          <label>Setor<select name="setor_id" value={formulario.setor_id} onChange={alterarCampo}><option value="">Sem setor</option>{setoresDaArea.map((setor) => <option key={setor.id} value={setor.id}>{setor.nome}</option>)}</select></label>
          <label>Responsável<select name="responsavel_id" value={formulario.responsavel_id} onChange={alterarCampo} required><option value="">Selecione</option>{usuarios.map((usuario) => <option key={usuario.id} value={usuario.id}>{usuario.nome}</option>)}</select></label>
          <label>Prazo<input type="datetime-local" name="prazo" value={formulario.prazo} onChange={alterarCampo} required /></label>
          <label>Prioridade<select name="prioridade" value={formulario.prioridade} onChange={alterarCampo}><option value="BAIXA">Baixa</option><option value="MEDIA">Média</option><option value="ALTA">Alta</option></select></label>
          <label>Custo estimado<input type="number" name="custo_estimado" min="0" step="0.01" value={formulario.custo_estimado} onChange={alterarCampo} required /></label>
          <button className="primary" type="submit" disabled={salvando}>{salvando ? 'Salvando...' : 'Criar tarefa'}</button>
        </form>
      )}
    </div>
  );
}
