import { useEffect, useState } from 'react';
import api from '../services/api';
import { Link } from 'react-router-dom';
import { Users, UserCheck, UserX } from 'lucide-react';

export default function Usuarios() {
  const [usuarios, setUsuarios] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');

  async function alternarStatus(id) {
    try {
      setErro('');

      const { data } = await api.patch('/usuarios/' + id + '/bloquear');

      setUsuarios(lista =>
        lista.map(usuario =>
          usuario.id === id
            ? { ...usuario, ativo: data.ativo }
            : usuario
        )
      );
    } catch (error) {
      setErro(
        error.response?.data?.mensagem ||
        'Não foi possível alterar o status do usuário.'
      );
    }
  }

  useEffect(() => {
    async function carregarUsuarios() {
      try {
        const { data } = await api.get('/usuarios');
        setUsuarios(data);
      } catch (error) {
        setErro(
          error.response?.data?.mensagem ||
          'Não foi possível carregar os usuários.'
        );
      } finally {
        setCarregando(false);
      }
    }

    carregarUsuarios();
  }, []);

  const ativos = usuarios.filter(usuario => usuario.ativo).length;
  const bloqueados = usuarios.filter(usuario => !usuario.ativo).length;

  return (
    <div className="content standalone">

      <div className="topbar">
      <div>
        <Link to="/dashboard">← Dashboard</Link>
      </div>
    </div>

      <div className="page-header">
        <div>
          <h1>Equipe</h1>
          <p>Gerencie os usuários e acompanhe o status da equipe.</p>
        </div>
      </div>

      <section className="team-summary">

        <div className="team-summary-card">
          <div className="team-summary-icon">
            <Users size={20} />
          </div>
          <div>
            <span>Total de usuários</span>
            <strong>{usuarios.length}</strong>
          </div>
        </div>

        <div className="team-summary-card">
          <div className="team-summary-icon">
            <UserCheck size={20} />
          </div>
          <div>
            <span>Usuários ativos</span>
            <strong>{ativos}</strong>
          </div>
        </div>

        <div className="team-summary-card">
          <div className="team-summary-icon">
            <UserX size={20} />
          </div>
          <div>
            <span>Bloqueados</span>
            <strong>{bloqueados}</strong>
          </div>
        </div>

      </section>

      {erro && (
        <div className="alert error" role="alert">
          {erro}
        </div>
      )}

      <section className="team-table-card">

        <div className="team-table-header">
          <div>
            <h2>Usuários da equipe</h2>
            <span>Lista de usuários cadastrados no TaskFlow</span>
          </div>
        </div>

        {carregando ? (
          <p className="team-loading">Carregando usuários...</p>
        ) : (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Nome</th>
                  <th>E-mail</th>
                  <th>Perfil</th>
                  <th>Área</th>
                  <th>Setor</th>
                  <th>Status</th>
                  <th>Ação</th>
                </tr>
              </thead>

              <tbody>
                {usuarios.length === 0 ? (
                  <tr>
                    <td colSpan="7" className="empty-state">
                      Nenhum usuário encontrado.
                    </td>
                  </tr>
                ) : (
                  usuarios.map(usuario => (
                    <tr key={usuario.id}>
                      <td>
                        <strong>{usuario.nome}</strong>
                      </td>

                      <td>{usuario.email}</td>

                      <td>{usuario.perfil}</td>

                      <td>{usuario.area_nome || '-'}</td>

                      <td>{usuario.setor_nome || '-'}</td>

                      <td>
                        <span
                          className={
                            usuario.ativo
                              ? 'team-status active'
                              : 'team-status blocked'
                          }
                        >
                          {usuario.ativo ? 'Ativo' : 'Bloqueado'}
                        </span>
                      </td>

                      <td>
                        <button
                          className="secondary"
                          onClick={() => alternarStatus(usuario.id)}
                        >
                          {usuario.ativo ? 'Bloquear' : 'Ativar'}
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}

      </section>

    </div>
  );
}