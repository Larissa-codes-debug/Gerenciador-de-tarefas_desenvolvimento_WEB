
import { useCallback, useEffect, useState } from 'react';
import api from '../services/api';
import { AuthContext } from './contexto';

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
      if (!ativo) return;

      localStorage.removeItem('accessToken');
      localStorage.removeItem('refreshToken');
      setUsuario(null);
    };

    async function carregarUsuario() {
      const token = localStorage.getItem('accessToken');

      if (!token) {
        if (ativo) {
          setUsuario(null);
          setCarregando(false);
        }
        return;
      }

      try {
        const response = await api.get('/auth/me');

        if (!ativo) return;

        const usuarioAutenticado =
          response.data?.usuario ??
          response.data?.user ??
          response.data;

        if (!usuarioAutenticado) {
          throw new Error('Dados do usuário não encontrados.');
        }

        setUsuario(usuarioAutenticado);
      } catch {
        if (ativo) {
          localStorage.removeItem('accessToken');
          localStorage.removeItem('refreshToken');
          setUsuario(null);
        }
      } finally {
        if (ativo) {
          setCarregando(false);
        }
      }
    }

    window.addEventListener('auth:expired', tratarExpiracao);

    carregarUsuario();

    return () => {
      ativo = false;
      window.removeEventListener('auth:expired', tratarExpiracao);
    };
  }, []);

  const login = useCallback(async (email, senha) => {
    try {
      const response = await api.post('/auth/login', {
        email: email.trim(),
        senha
      });

      const dados = response.data;

      const accessToken =
        dados?.accessToken ?? dados?.access_token;

      const refreshToken =
        dados?.refreshToken ?? dados?.refresh_token;

      const usuarioLogado =
        dados?.usuario ?? dados?.user;

      if (!accessToken || !usuarioLogado) {
        throw new Error(
          'Resposta inválida do servidor durante a autenticação.'
        );
      }

      localStorage.setItem('accessToken', accessToken);

      if (refreshToken) {
        localStorage.setItem('refreshToken', refreshToken);
      } else {
        localStorage.removeItem('refreshToken');
      }

      setUsuario(usuarioLogado);

      return usuarioLogado;
    } catch (error) {
      localStorage.removeItem('accessToken');
      localStorage.removeItem('refreshToken');
      setUsuario(null);

      throw error;
    }
  }, []);

  const logout = useCallback(async () => {
    const refreshToken = localStorage.getItem('refreshToken');

    try {
      if (refreshToken) {
        await api.post('/auth/logout', { refreshToken });
      }
    } catch {
      // A sessão local será encerrada mesmo se a API estiver indisponível.
    } finally {
      encerrarSessaoLocal();
    }
  }, [encerrarSessaoLocal]);

  return (
    <AuthContext.Provider
      value={{
        usuario,
        carregando,
        login,
        logout
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

