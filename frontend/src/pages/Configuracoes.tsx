
import { useState } from "react";
import type { FormEvent } from "react";
import { atualizarLimite, consultarPerfil } from "../services/usuarioService";
import type { Usuario } from "../services/usuarioService";

interface Props {
    usuario: Usuario;
    onAtualizar: (usuario: Usuario) => void;
}

export default function Configuracoes({
    usuario,
    onAtualizar
}: Props) {
    const [limite, setLimite] = useState(String(usuario.limiteMensal));
    const [mensagem, setMensagem] = useState("");
    const [erro, setErro] = useState("");
    const [salvando, setSalvando] = useState(false);

    async function salvar(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setErro("");
        setMensagem("");
        setSalvando(true);

        try {
            await atualizarLimite(Number(limite));
            onAtualizar(await consultarPerfil());
            setMensagem("Limite mensal atualizado com sucesso!");
        } catch (e) {
            setErro(e instanceof Error ? e.message : "Erro ao atualizar.");
        } finally {
            setSalvando(false);
        }
    }

    return (
        <div className="text-white space-y-6">
            <header>
                <h1 className="text-3xl font-bold">Configurações</h1>
                <p className="text-slate-400 mt-2">
                    Gerencie sua conta e suas preferências financeiras.
                </p>
            </header>

            <section className="bg-slate-800 border border-slate-700 rounded-xl p-6 space-y-4">
                <h2 className="text-xl font-semibold">Meu perfil</h2>

                <div>
                    <p className="text-slate-400">Nome</p>
                    <strong>{usuario.nome}</strong>
                </div>

                <div>
                    <p className="text-slate-400">E-mail</p>
                    <strong>{usuario.email}</strong>
                </div>
            </section>

            <form
                onSubmit={salvar}
                className="bg-slate-800 border border-slate-700 rounded-xl p-6 space-y-4"
            >
                <h2 className="text-xl font-semibold">
                    Limite mensal
                </h2>

                <p className="text-slate-400">
                    Defina quanto você pretende gastar por mês.
                </p>

                <input
                    type="number"
                    min="0"
                    step="0.01"
                    required
                    value={limite}
                    onChange={e => setLimite(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-white"
                />

                <button
                    type="submit"
                    disabled={salvando}
                    className="bg-emerald-600 hover:bg-emerald-500 rounded-lg px-5 py-3 font-semibold"
                >
                    {salvando ? "Salvando..." : "Salvar limite"}
                </button>

                {mensagem && (
                    <p className="text-emerald-400">{mensagem}</p>
                )}

                {erro && (
                    <p className="text-red-400">{erro}</p>
                )}
            </form>
        </div>
    );
}
