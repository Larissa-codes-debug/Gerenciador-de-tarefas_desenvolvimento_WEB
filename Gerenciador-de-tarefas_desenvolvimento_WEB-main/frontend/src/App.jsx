import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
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

const perfisGestao = ['ADMIN', 'GESTOR', 'SUPERVISOR'];

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/cadastro" element={<Cadastro />} />
          <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="/tarefas" element={<ProtectedRoute><Tarefas /></ProtectedRoute>} />
          <Route path="/tarefas/nova" element={<ProtectedRoute roles={perfisGestao}><TarefaForm /></ProtectedRoute>} />
          <Route path="/tarefas/:id" element={<ProtectedRoute><TarefaDetalhe /></ProtectedRoute>} />
          <Route path="/usuarios" element={<ProtectedRoute roles={perfisGestao}><Usuarios /></ProtectedRoute>} />
          <Route path="/relatorios" element={<ProtectedRoute roles={perfisGestao}><Relatorios /></ProtectedRoute>} />
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
