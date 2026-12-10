
import { useEffect, useState } from "react";
import { Wallet } from "lucide-react";
import { consultarSaldo } from "../services/transacaoService";
import type { Usuario } from "../services/usuarioService";

interface Props {
    usuario: Usuario;
}

export default function Contas({ usuario }: Props) {
    const [saldo, setSaldo] = useState<number | null>(null);
    const [erro, setErro] = useState("");

    useEffect(() => {
        consultarSaldo()
            .then(setSaldo)
            .catch(e => setErro(e.message));
    }, []);

    function moeda(valor: number) {
        return Number(valor).toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL"
        });
    }

    return (
        <div className="text-white space-y-6">
            <header>
                <h1 className="text-3xl font-bold">Contas</h1>
                <p className="text-slate-400 mt-2">
                    Acompanhe seu saldo financeiro.
                </p>
            </header>

            <section className="bg-slate-800 border border-slate-700 rounded-xl p-6 space-y-5">
                <div className="flex items-center gap-3 text-emerald-400">
                    <Wallet size={26} />
                    <h2 className="text-xl font-semibold">
                        Conta principal
                    </h2>
                </div>

                <div>
                    <p className="text-slate-400">Titular</p>
                    <strong>{usuario.nome}</strong>
                </div>

                <div>
                    <p className="text-slate-400">Saldo disponível</p>
                    <strong className="text-3xl text-emerald-400">
                        {saldo === null ? "—" : moeda(saldo)}
                    </strong>
                </div>

                <div>
                    <p className="text-slate-400">Saldo inicial</p>
                    <strong>{moeda(usuario.saldoInicial)}</strong>
                </div>

                <div>
                    <p className="text-slate-400">Limite mensal</p>
                    <strong>{moeda(usuario.limiteMensal)}</strong>
                </div>

                {erro && <p className="text-red-400">{erro}</p>}
            </section>
        </div>
    );
}
