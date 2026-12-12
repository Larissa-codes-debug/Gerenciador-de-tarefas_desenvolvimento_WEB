
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  Link
} from 'react-router-dom';

import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';

import Login from './pages/Login';
import Cadastro from './pages/Cadastro';
import Dashboard from './pages/Dashboard';
import Tarefas from './pages/Tarefas';
import TarefaForm from './pages/TarefaForm';
import TarefaDetalhe from './pages/TarefaDetalhe';
import Usuarios from './pages/Usuarios';
import Relatorios from './pages/Relatorios';

import './index.css';

function PaginaNaoEncontrada() {
  return (
    <main style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '24px',
      textAlign: 'center'
    }}>
      <h1>404 - Página não encontrada</h1>
      <p>O endereço acessado não corresponde a uma página disponível.</p>
      <Link to="/">Voltar para o login</Link>
    </main>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Login: aceita tanto / quanto /login */}
          <Route path="/" element={<Login />} />
          <Route path="/login" element={<Login />} />

          <Route path="/cadastro" element={<Cadastro />} />

          {/* Páginas protegidas */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />

          <Route
            path="/tarefas"
            element={
              <ProtectedRoute>
                <Tarefas />
              </ProtectedRoute>
            }
          />

          <Route
            path="/tarefas/nova"
            element={
              <ProtectedRoute roles={['ADMIN', 'GESTOR', 'SUPERVISOR']}>
                <TarefaForm />
              </ProtectedRoute>
            }
          />

          <Route
            path="/tarefas/:id"
            element={
              <ProtectedRoute>
                <TarefaDetalhe />
              </ProtectedRoute>
            }
          />

          <Route
            path="/usuarios"
            element={
              <ProtectedRoute>
                <Usuarios />
              </ProtectedRoute>
            }
          />

          <Route
            path="/relatorios"
            element={
              <ProtectedRoute>
                <Relatorios />
              </ProtectedRoute>
            }
          />

          {/* Qualquer endereço inexistente */}
          <Route path="*" element={<PaginaNaoEncontrada />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
