import { useState } from "react";
import type { FormEvent } from "react";
import { login, cadastrarUsuario } from "../services/usuarioService";
import type { Usuario } from "../services/usuarioService";
import "./Login.css";

interface Props {
    onLogin: (usuario: Usuario) => void;
}

export default function Login({ onLogin }: Props) {
    const [cadastro, setCadastro] = useState(false);
    const [nome, setNome] = useState("");
    const [email, setEmail] = useState("");
    const [senha, setSenha] = useState("");
    const [erro, setErro] = useState("");
    const [carregando, setCarregando] = useState(false);

    async function enviar(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setErro("");
        setCarregando(true);

        try {
            if (cadastro) {
                await cadastrarUsuario({
                    nome,
                    email,
                    senha,
                    saldoInicial: 0,
                    limiteMensal: 0
                });
            }

            const usuario = await login(email, senha);
            onLogin(usuario);
        } catch (e) {
            setErro(e instanceof Error ? e.message : "Erro na autenticação");
        } finally {
            setCarregando(false);
        }
    }

    return (
        <div className="auth-container">
            <form className="auth-card" onSubmit={enviar}>
                <h1>FinanTrack</h1>
                <h2>{cadastro ? "Criar conta" : "Entrar"}</h2>

                {cadastro && (
                    <input
                        placeholder="Nome completo"
                        value={nome}
                        onChange={e => setNome(e.target.value)}
                        required
                    />
                )}

                <input
                    type="email"
                    placeholder="E-mail"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    required
                />

                <input
                    type="password"
                    placeholder="Senha"
                    value={senha}
                    onChange={e => setSenha(e.target.value)}
                    minLength={8}
                    required
                />

                {erro && <p className="auth-erro">{erro}</p>}

                <button type="submit" disabled={carregando}>
                    {carregando ? "Aguarde..." : cadastro ? "Cadastrar" : "Entrar"}
                </button>

                <button
                    type="button"
                    className="auth-alternar"
                    onClick={() => {
                        setCadastro(!cadastro);
                        setErro("");
                    }}
                >
                    {cadastro ? "Já tenho uma conta" : "Criar uma conta"}
                </button>
            </form>
        </div>
    );
}