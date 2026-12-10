import { api } from "./api";

export interface Transacao {
    id: number;
    descricao: string;
    valor: number;
    tipo: "Entrada" | "Saída";
    data: string;
    idUsuario: number;
    idCategoria: number;
}

export type NovaTransacao = Omit<Transacao, "id" | "idUsuario">;

export function listarTransacoes() {
    return api<Transacao[]>("/transacoes");
}

export function cadastrarTransacao(dados: NovaTransacao) {
    return api<Transacao>("/transacoes", "POST", dados);
}

export function editarTransacao(id: number, dados: NovaTransacao) {
    return api<Transacao>(`/transacoes/${id}`, "PUT", dados);
}

export function excluirTransacao(id: number) {
    return api<void>(`/transacoes/${id}`, "DELETE");
}

export function consultarSaldo() {
    return api<number>("/transacoes/saldo");
}

export function consultarReceitas() {
    return api<number>("/transacoes/receitas");
}

export function consultarDespesas() {
    return api<number>("/transacoes/despesas");
}