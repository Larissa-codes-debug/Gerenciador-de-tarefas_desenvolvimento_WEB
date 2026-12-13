import { useCallback, useEffect, useState } from 'react';
import api from '../services/api';
import { AuthContext } from './contexto';

const usuarioDemo = {
  id: 1,
  nome: 'Ana Carolina',
  email: 'admin@taskflow.com',
  perfil: 'ADMIN'
};

export function AuthProvider({ children }) {
  const [usuario, setUsuario] = useState(null);
  const [carregando, setCarregando] = useState(true);

  const encerrarSessaoLocal = useCallback(() => {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
    setUsuario(null);
  }, []);

  useEffect(() => {
    let ativo = true;

    const tratarExpiracao = () => {
      if (ativo) setUsuario(null);
    };

    window.addEventListener('auth:expired', tratarExpiracao);

    async function carregarUsuario() {
      const token = localStorage.getItem('accessToken');

      if (!token) {
        if (ativo) setCarregando(false);
        return;
      }

      if (token === 'demo-access-token') {
        if (ativo) {
          setUsuario(usuarioDemo);
          setCarregando(false);
        }
        return;
      }

      try {
        const { data } = await api.get('/auth/me');

        if (ativo) {
          setUsuario(data);
        }
      } catch {
        encerrarSessaoLocal();
      } finally {
        if (ativo) {
          setCarregando(false);
        }
      }
    }

    carregarUsuario();

    return () => {
      ativo = false;
      window.removeEventListener('auth:expired', tratarExpiracao);
    };
  }, [encerrarSessaoLocal]);

  const login = useCallback(async (email, senha) => {
    const response = await api.post('/auth/login', { email, senha });
    const { token: accessToken, refreshToken, usuario: usuarioLogado } = response.data;

    localStorage.setItem('accessToken', accessToken);
    localStorage.setItem('refreshToken', refreshToken);
    setUsuario(usuarioLogado);

    return usuarioLogado;
  }, []);

  const logout = useCallback(async () => {
    const refreshToken = localStorage.getItem('refreshToken');

    if (refreshToken === 'demo-refresh-token') {
      encerrarSessaoLocal();
      return;
    }

    try {
      if (refreshToken) {
        await api.post('/auth/logout', { refreshToken });
      }
    } finally {
      encerrarSessaoLocal();
    }
  }, [encerrarSessaoLocal]);

  return (
    <AuthContext.Provider value={{ usuario, carregando, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}


