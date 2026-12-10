import { api, atualizarCsrf } from "./api";

export interface Usuario {
    id: number;
    nome: string;
    email: string;
    saldoInicial: number;
    limiteMensal: number;
}

export interface CadastroUsuario {
    nome: string;
    email: string;
    senha: string;
    saldoInicial: number;
    limiteMensal: number;
}

export function cadastrarUsuario(dados: CadastroUsuario) {
    return api<Usuario>("/usuarios/cadastro", "POST", dados);
}

export async function login(email: string, senha: string) {
    await atualizarCsrf();

    const usuario = await api<Usuario>(
        "/usuarios/login", "POST", { email, senha }
    );

    await atualizarCsrf();

    return usuario;
}

export async function logout() {
    await api<void>("/usuarios/logout", "POST");
    await atualizarCsrf();
}

export function consultarPerfil() {
    return api<Usuario>("/usuarios/perfil");
}

export function atualizarLimite(limite: number) {
    return api<Usuario>("/usuarios/limite", "PUT", limite);
}