import { api } from "./api";

export interface RelatorioLimite {
    id_usuario: number;
    usuario: string;
    limite_mensal: number;
    total_gasto: number;
    limite_restante: number;
    situacao: string;
}

export interface RelatorioMensal {
    id_usuario: number;
    usuario: string;
    total_entradas: number;
    total_saidas: number;
    resultado_mensal: number;
}

export function consultarRelatorioMensal() {
    return api<RelatorioMensal[]>("/relatorios/mensal");
}

export function consultarRelatorioLimite() {
    return api<RelatorioLimite[]>("/relatorios/limite");
}

export function consultarGastosPorCategoria() {
    return api("/relatorios/categorias");
}

export function consultarHistoricoMensal() {
    return api("/relatorios/historico");
}

export function consultarPainelCompleto() {
    return api("/relatorios/painel");
}