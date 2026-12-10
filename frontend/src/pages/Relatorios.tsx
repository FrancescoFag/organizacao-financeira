
import { useEffect, useState } from "react";

import {
    consultarRelatorioMensal,
    consultarRelatorioLimite
} from "../services/relatorioService";

import type {
    RelatorioMensal,
    RelatorioLimite
} from "../services/relatorioService";

export default function Relatorios() {
    const [mensal, setMensal] = useState<RelatorioMensal | null>(null);
    const [limite, setLimite] = useState<RelatorioLimite | null>(null);
    const [erro, setErro] = useState("");
    const [carregando, setCarregando] = useState(true);

    useEffect(() => {
        Promise.all([
            consultarRelatorioMensal(),
            consultarRelatorioLimite()
        ]).then(([m, l]) => {
            setMensal(m[0] ?? null);
            setLimite(l[0] ?? null);
        }).catch(e => setErro(e.message))
          .finally(() => setCarregando(false));
    }, []);

    function moeda(valor: number) {
        return Number(valor).toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL"
        });
    }

    const percentual =
        limite && Number(limite.limite_mensal) > 0
            ? Number(limite.total_gasto) /
              Number(limite.limite_mensal) * 100
            : 0;

    const cor = percentual >= 100
        ? "#EF4444"
        : percentual >= 80
            ? "#F59E0B"
            : percentual >= 60
                ? "#EAB308"
                : "#10B981";

    const cartao =
        "bg-slate-800 border border-slate-700 rounded-xl p-6";

    if (carregando) {
        return <p className="text-white">Carregando relatórios...</p>;
    }

    return (
        <div className="text-white space-y-6">
            <header>
                <h1 className="text-3xl font-bold">
                    Relatórios
                </h1>

                <p className="text-slate-400 mt-2">
                    Analise seu desempenho financeiro mensal.
                </p>
            </header>

            {erro && (
                <p className="text-red-400">{erro}</p>
            )}

            <h2 className="text-xl font-semibold">
                Resumo do mês
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className={cartao}>
                    <p className="text-slate-400">
                        Total de receitas
                    </p>

                    <strong className="text-2xl text-emerald-400">
                        {moeda(mensal?.total_entradas ?? 0)}
                    </strong>
                </div>

                <div className={cartao}>
                    <p className="text-slate-400">
                        Total de despesas
                    </p>

                    <strong className="text-2xl text-red-400">
                        {moeda(mensal?.total_saidas ?? 0)}
                    </strong>
                </div>

                <div className={cartao}>
                    <p className="text-slate-400">
                        Resultado mensal
                    </p>

                    <strong className="text-2xl">
                        {moeda(mensal?.resultado_mensal ?? 0)}
                    </strong>
                </div>
            </div>

            {limite && (
                <section className={`${cartao} space-y-5`}>
                    <h2 className="text-xl font-semibold">
                        Controle de gastos
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                            <p className="text-slate-400">
                                Limite mensal
                            </p>
                            <strong>
                                {moeda(limite.limite_mensal)}
                            </strong>
                        </div>

                        <div>
                            <p className="text-slate-400">
                                Total gasto
                            </p>
                            <strong>
                                {moeda(limite.total_gasto)}
                            </strong>
                        </div>

                        <div>
                            <p className="text-slate-400">
                                Limite restante
                            </p>
                            <strong>
                                {moeda(limite.limite_restante)}
                            </strong>
                        </div>
                    </div>

                    {Number(limite.limite_mensal) > 0 && (
                        <>
                            <div className="flex justify-between">
                                <span>Limite utilizado</span>
                                <strong>
                                    {percentual.toFixed(1)}%
                                </strong>
                            </div>

                            <div className="w-full h-4 bg-slate-700 rounded-full overflow-hidden">
                                <div
                                    className="h-full rounded-full"
                                    style={{
                                        width: `${Math.min(percentual, 100)}%`,
                                        backgroundColor: cor
                                    }}
                                />
                            </div>
                        </>
                    )}

                    <p style={{ color: cor }}>
                        Situação: {limite.situacao}
                    </p>
                </section>
            )}
        </div>
    );
}
