import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import {
  LogOut,
  LayoutDashboard,
  ClipboardCheck,
  Users,
  BarChart3,
  Bell,
  FolderKanban,
  Clock3,
  ListTodo,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { useAuth } from '../context/useAuth';
import logo from '../assets/LOGO_GERENCIAMENTO.png';

export default function Dashboard() {
  const { usuario, logout } = useAuth();
  const [dashboard, setDashboard] = useState(null);
  const [erro, setErro] = useState('');
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    let ativo = true;

    api.get('/dashboard')
      .then(({ data }) => {
        if (!ativo) return;
        const resumo = data.resumo || {};
        setDashboard({
          resumo: {
            total: Number(resumo.total || 0),
            pendentes: Number(resumo.pendentes || 0),
            andamento: Number(resumo.em_andamento || 0),
            concluidas: Number(resumo.concluidas || 0),
            atrasadas: Number(resumo.atrasadas || 0),
            percentual: Math.round(Number(resumo.percentual_medio || 0)),
            prioridades: (data.por_prioridade || []).map((item) => ({
              nome: item.prioridade,
              valor: Number(item.total || 0),
            })),
            areas: (data.por_area || []).map((item) => ({
              nome: item.nome,
              valor: Number(item.total || 0),
            })),
            funcionarios: (data.por_funcionario || []).map((item) => ({
              nome: item.nome,
              valor: Number(item.total || 0),
            })),
          },
        });
      })
      .catch((error) => {
        if (ativo) setErro(error.response?.data?.mensagem || 'Não foi possível carregar o dashboard.');
      })
      .finally(() => {
        if (ativo) setCarregando(false);
      });

    return () => { ativo = false; };
  }, []);

  const d = dashboard?.resumo;

  if (carregando) return <div className="loading">Carregando dashboard...</div>;
  if (erro) return <div className="content"><div className="alert error" role="alert">{erro}</div></div>;
  if (!d) return <div className="content">Nenhum dado disponível.</div>;

  return (
    <div className="dashboard-page">

      <header className="dashboard-header">
        <img
          src={logo}
          alt="TaskFlow"
          className="dashboard-logo"
        />

        <div className="dashboard-user">
          <div className="user-icon">●</div>

          <div>
            <strong>{usuario?.nome || 'NOME DO USUÁRIO'}</strong>
            <small>{usuario?.perfil || 'ADMIN'}</small>
          </div>

          <Bell size={16} />
        </div>
      </header>

      <div className="dashboard-layout">

        <aside className="dashboard-sidebar">

          <nav>

              <Link className="dashboard-menu active" to="/dashboard">
                <LayoutDashboard size={16} />
                Dashboard
              </Link>

              <Link className="dashboard-menu" to="/tarefas">
                <ClipboardCheck size={16} />
                Minhas Tarefas
              </Link>

              {['ADMIN', 'GESTOR', 'SUPERVISOR'].includes(usuario?.perfil) && (
                <>
                  <Link className="dashboard-menu" to="/usuarios">
                    <Users size={16} />
                    Equipe
                  </Link>
                  <Link className="dashboard-menu" to="/relatorios">
                    <BarChart3 size={16} />
                    Relatórios
                  </Link>
                </>
              )}

            </nav>

            <div className="dashboard-sidebar-bottom">
              <div className="dashboard-sidebar-motto">
                <span>GESTÃO</span>
                <span>ORGANIZAÇÃO</span>
                <span>RESULTADOS</span>
              </div>

              <button className="dashboard-logout" onClick={logout}>
                <LogOut size={16} />
                Sair
              </button>
            </div>

        </aside>

        <main className="dashboard-main">

          <div className="dashboard-title">
            <h1>Dashboard</h1>
            <p>Visão geral de atividades e desempenho da equipe</p>
          </div>

          <section className="dashboard-cards">

  <div className="dashboard-card">
    <FolderKanban className="card-icon total-icon" />
    <span>Total de Tarefas</span>
    <strong>{d.total}</strong>
  </div>

  <div className="dashboard-card">
    <Clock3 className="card-icon pending-icon" />
    <span>Tarefas pendentes</span>
    <strong>{d.pendentes}</strong>
  </div>

  <div className="dashboard-card">
    <ListTodo className="card-icon progress-icon" />
    <span>Tarefas em andamento</span>
    <strong>{d.andamento}</strong>
  </div>

  <div className="dashboard-card">
    <CheckCircle2 className="card-icon done-icon" />
    <span>Tarefas concluídas</span>
    <strong>{d.concluidas}</strong>
  </div>

  <div className="dashboard-card">
    <AlertCircle className="card-icon late-icon" />
    <span>Tarefas atrasadas</span>
    <strong>{d.atrasadas}</strong>
  </div>

</section>


          <section className="dashboard-charts">

            <div className="dashboard-panel attendance-panel">

              <h3>Percentual médio de atendimento</h3>

              <div
                className="donut"
                style={{
                  '--percentual': `${d.percentual * 3.6}deg`
                }}
              >
                <div>
                  <strong>{d.percentual}%</strong>
                </div>
              </div>

            </div>

            <div className="dashboard-panel">

              <h3>Tarefas por prioridade</h3>

              <div className="priority-chart">

                {d.prioridades.map((item) => (
                  <div className="priority-column" key={item.nome}>

                    <div
                      className={`priority-bar ${item.nome.toLowerCase()}`}
                      style={{ height: `${item.valor * 4}px` }}
                    />

                    <strong>{item.valor}</strong>

                    <small>{item.nome}</small>

                  </div>
                ))}

              </div>

            </div>

            <div className="dashboard-panel">

              <h3>Tarefas por Área/Setor</h3>

              <div className="horizontal-chart">

                {d.areas.map((item) => (
                  <div className="horizontal-row" key={item.nome}>

                    <span>{item.nome}</span>

                    <div className="horizontal-track">
                      <div
                        className="horizontal-fill"
                        style={{ width: `${Math.min(100, (item.valor / Math.max(1, ...d.areas.map((area) => area.valor))) * 100)}%` }}
                      />
                    </div>

                    <strong>{item.valor}</strong>

                  </div>
                ))}

              </div>

            </div>

            <div className="dashboard-panel">

              <h3>Tarefas por funcionário</h3>

              <div className="horizontal-chart">

                {d.funcionarios.map((item) => (
                  <div className="horizontal-row" key={item.nome}>

                    <span>{item.nome}</span>

                    <div className="horizontal-track">
                      <div
                        className="horizontal-fill"
                        style={{ width: `${Math.min(100, item.valor)}%` }}
                      />
                    </div>

                    <strong>{item.valor}%</strong>

                  </div>
                ))}

              </div>

            </div>

          </section>

        </main>

      </div>

    </div>
  );
}