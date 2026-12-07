import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";
import logo from "../assets/LOGO_GERENCIAMENTO.png";
import "./Login.css";

export default function Cadastro() {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [confirmarSenha, setConfirmarSenha] = useState("");
  const [erro, setErro] = useState("");
  const [sucesso, setSucesso] = useState("");
  const [carregando, setCarregando] = useState(false);
  const nav = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    setErro("");
    setSucesso("");

    if (senha !== confirmarSenha) {
      setErro("As senhas não coincidem.");
      return;
    }

    setCarregando(true);

    try {
      await api.post("/auth/register", { nome, email, senha });
      setSucesso("Conta criada com sucesso! Redirecionando para o login...");
      setTimeout(() => nav("/"), 1500);
    } catch (error) {
      setErro(error.response?.data?.mensagem || "Não foi possível criar a conta.");
    } finally {
      setCarregando(false);
    }
  };

  return (
    <main className="login-container">
      <section className="login-banner">
        <img src={logo} alt="TASKFLOW — Sistema de Gerenciamento de Tarefas e Atividades" className="brand-logo" />
      </section>

      <section className="login-right-side">
        <form className="login-card" onSubmit={submit}>
            <div className="login-welcome">
              <h2>Criar conta</h2>
              <p>Preencha os dados para criar sua conta</p>
            </div>
          <div className="login-fields">
            <label htmlFor="nome">Nome:</label>
            <input id="nome" type="text" placeholder="Seu nome" value={nome} onChange={(e) => setNome(e.target.value)} autoComplete="name" required />

            <label htmlFor="email">E-mail:</label>
            <input id="email" type="email" placeholder="seu@email.com" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" required />

            <label htmlFor="senha">Senha:</label>
            <input id="senha" type="password" placeholder="Mínimo de 12 caracteres" value={senha} onChange={(e) => setSenha(e.target.value)} autoComplete="new-password" minLength={12} required />

            <label htmlFor="confirmarSenha">Confirmar senha:</label>
            <input id="confirmarSenha" type="password" placeholder="Digite a senha novamente" value={confirmarSenha} onChange={(e) => setConfirmarSenha(e.target.value)} autoComplete="new-password" minLength={12} required />
          </div>

          {erro && (
            <div className="alert error" role="alert">
              {erro}
            </div>
          )}

          {sucesso && (
            <div className="alert" role="status">
              {sucesso}
            </div>
          )}

          <button className="login-button" type="submit" disabled={carregando}>
            {carregando ? "Criando conta..." : "Criar conta"}
          </button>

          <p className="login-register">
            Já possui uma conta?
            <Link to="/" className="register-link">
              Entrar
            </Link>
          </p>
        </form>
      </section>
    </main>
  );
}
