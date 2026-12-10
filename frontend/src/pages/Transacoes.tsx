
import { useEffect, useState } from "react";
import type { FormEvent } from "react";

import {
    listarTransacoes,
    cadastrarTransacao,
    editarTransacao,
    excluirTransacao
} from "../services/transacaoService";

import type {
    Transacao,
    NovaTransacao
} from "../services/transacaoService";

import { listarCategorias } from "../services/categoriaService";
import type { Categoria } from "../services/categoriaService";

function dataHoje() {
    const hoje = new Date();
    return `${hoje.getFullYear()}-${String(hoje.getMonth() + 1).padStart(2, "0")}-${String(hoje.getDate()).padStart(2, "0")}`;
}

export default function Transacoes() {
    const [transacoes, setTransacoes] = useState<Transacao[]>([]);
    const [categorias, setCategorias] = useState<Categoria[]>([]);
    const [descricao, setDescricao] = useState("");
    const [valor, setValor] = useState("");
    const [tipo, setTipo] = useState<"Entrada" | "Saída">("Saída");
    const [data, setData] = useState(dataHoje());
    const [idCategoria, setIdCategoria] = useState("");
    const [editando, setEditando] = useState<number | null>(null);
    const [erro, setErro] = useState("");
    const [mensagem, setMensagem] = useState("");
    const [ocupado, setOcupado] = useState(false);

    useEffect(() => {
        Promise.all([
            listarTransacoes(),
            listarCategorias()
        ]).then(([t, c]) => {
            setTransacoes(t);
            setCategorias(c);
        }).catch(e => setErro(e.message));
    }, []);

    function limpar() {
        setDescricao("");
        setValor("");
        setTipo("Saída");
        setData(dataHoje());
        setIdCategoria("");
        setEditando(null);
    }

    async function salvar(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setErro("");
        setMensagem("");
        setOcupado(true);

        const dados: NovaTransacao = {
            descricao,
            valor: Number(valor),
            tipo,
            data,
            idCategoria: Number(idCategoria)
        };

        try {
            if (editando !== null) {
                await editarTransacao(editando, dados);
                setMensagem("Transação atualizada!");
            } else {
                await cadastrarTransacao(dados);
                setMensagem("Transação cadastrada!");
            }

            limpar();
            setTransacoes(await listarTransacoes());
        } catch (e) {
            setErro(e instanceof Error ? e.message : "Erro ao salvar.");
        } finally {
            setOcupado(false);
        }
    }

    function iniciarEdicao(t: Transacao) {
        setEditando(t.id);
        setDescricao(t.descricao);
        setValor(String(t.valor));
        setTipo(t.tipo);
        setData(t.data);
        setIdCategoria(String(t.idCategoria));
        setErro("");
        setMensagem("");
    }

    async function excluir(id: number) {
        if (!window.confirm("Deseja excluir esta transação?")) return;

        setErro("");
        setMensagem("");
        setOcupado(true);

        try {
            await excluirTransacao(id);

            if (editando === id) limpar();

            setTransacoes(await listarTransacoes());
            setMensagem("Transação excluída!");
        } catch (e) {
            setErro(e instanceof Error ? e.message : "Erro ao excluir.");
        } finally {
            setOcupado(false);
        }
    }

    const campo = "w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-white";

    return (
        <div className="text-white space-y-6">
            <header>
                <h1 className="text-3xl font-bold">Transações</h1>
                <p className="text-slate-400 mt-2">
                    Gerencie suas receitas e despesas.
                </p>
            </header>

            <form
                onSubmit={salvar}
                className="bg-slate-800 border border-slate-700 rounded-xl p-6 space-y-4"
            >
                <h2 className="text-xl font-semibold">
                    {editando !== null ? "Editar transação" : "Nova transação"}
                </h2>

                <fieldset disabled={ocupado} className="space-y-4">
                    <input
                        className={campo}
                        placeholder="Descrição"
                        value={descricao}
                        onChange={e => setDescricao(e.target.value)}
                        maxLength={150}
                        required
                    />

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <input
                            className={campo}
                            type="number"
                            placeholder="Valor (R$)"
                            min="0.01"
                            step="0.01"
                            value={valor}
                            onChange={e => setValor(e.target.value)}
                            required
                        />

                        <select
                            className={campo}
                            value={tipo}
                            onChange={e => {
                                setTipo(e.target.value as "Entrada" | "Saída");
                                setIdCategoria("");
                            }}
                        >
                            <option value="Saída">Despesa</option>
                            <option value="Entrada">Receita</option>
                        </select>

                        <input
                            className={campo}
                            type="date"
                            value={data}
                            onChange={e => setData(e.target.value)}
                            required
                        />

                        <select
                            className={campo}
                            value={idCategoria}
                            onChange={e => setIdCategoria(e.target.value)}
                            required
                        >
                            <option value="">Selecione uma categoria</option>

                            {categorias
                                .filter(c => c.tipo === tipo)
                                .map(c => (
                                    <option key={c.id} value={c.id}>
                                        {c.nome}
                                    </option>
                                ))}
                        </select>
                    </div>

                    <div className="flex gap-3">
                        <button
                            type="submit"
                            className="bg-emerald-600 hover:bg-emerald-500 rounded-lg px-5 py-3 font-semibold"
                        >
                            {ocupado
                                ? "Aguarde..."
                                : editando !== null
                                    ? "Salvar alterações"
                                    : "Cadastrar transação"}
                        </button>

                        {editando !== null && (
                            <button
                                type="button"
                                onClick={limpar}
                                className="bg-slate-700 rounded-lg px-5 py-3"
                            >
                                Cancelar
                            </button>
                        )}
                    </div>
                </fieldset>

                {erro && <p className="text-red-400">{erro}</p>}
                {mensagem && <p className="text-emerald-400">{mensagem}</p>}
            </form>

            <section className="bg-slate-800 border border-slate-700 rounded-xl p-6">
                <h2 className="text-xl font-semibold mb-5">
                    Histórico de transações
                </h2>

                {transacoes.length === 0 && (
                    <p className="text-slate-400">
                        Nenhuma transação registrada.
                    </p>
                )}

                {transacoes.map(t => (
                    <div
                        key={t.id}
                        className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-700 py-4"
                    >
                        <div>
                            <strong>{t.descricao}</strong>

                            <p className="text-sm text-slate-400">
                                {categorias.find(c => c.id === t.idCategoria)?.nome}
                                {" • "}
                                {t.data.split("-").reverse().join("/")}
                            </p>
                        </div>

                        <strong className={
                            t.tipo === "Entrada"
                                ? "text-emerald-400"
                                : "text-red-400"
                        }>
                            {t.tipo === "Entrada" ? "+" : "-"}
                            {Number(t.valor).toLocaleString("pt-BR", {
                                style: "currency",
                                currency: "BRL"
                            })}
                        </strong>

                        <div className="flex gap-4">
                            <button
                                disabled={ocupado}
                                onClick={() => iniciarEdicao(t)}
                                className="text-blue-400"
                            >
                                Editar
                            </button>

                            <button
                                disabled={ocupado}
                                onClick={() => excluir(t.id)}
                                className="text-red-400"
                            >
                                Excluir
                            </button>
                        </div>
                    </div>
                ))}
            </section>
        </div>
    );
}
