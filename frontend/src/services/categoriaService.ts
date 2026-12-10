import { api } from "./api";

export interface Categoria {
    id: number;
    nome: string;
    tipo: string;
}

export function listarCategorias() {
    return api<Categoria[]>("/categorias");
}