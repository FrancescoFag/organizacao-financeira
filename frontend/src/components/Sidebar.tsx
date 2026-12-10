
import {
    LayoutDashboard,
    ArrowLeftRight,
    Wallet,
    ChartNoAxesCombined,
    Settings,
    CircleHelp,
    LogOut,
    Landmark
} from "lucide-react";

export type Pagina =
    | "dashboard"
    | "transacoes"
    | "contas"
    | "relatorios"
    | "configuracoes"
    | "ajuda";

interface Props {
    pagina: Pagina;
    onNavigate: (pagina: Pagina) => void;
    onLogout: () => void;
}

export default function Sidebar({
    pagina,
    onNavigate,
    onLogout
}: Props) {
    const menus = [
        { id: "dashboard", nome: "Dashboard", Icon: LayoutDashboard },
        { id: "transacoes", nome: "Transações", Icon: ArrowLeftRight },
        { id: "contas", nome: "Contas", Icon: Wallet },
        { id: "relatorios", nome: "Relatórios", Icon: ChartNoAxesCombined }
    ] as const;

    function estilo(id: Pagina) {
        return `flex items-center gap-3 p-3 rounded-lg ${
            pagina === id
                ? "bg-emerald-500/10 text-emerald-400"
                : "text-slate-400 hover:bg-slate-800 hover:text-white"
        }`;
    }

    return (
        <aside className="w-64 shrink-0 min-h-screen bg-[#111827] border-r border-slate-800 flex flex-col p-5">
            <div className="flex items-center gap-3 mb-10">
                <div className="bg-emerald-500 p-2 rounded-xl">
                    <Landmark size={24} className="text-white" />
                </div>

                <h1 className="text-xl font-bold text-white">
                    Finan<span className="text-emerald-400">Track</span>
                </h1>
            </div>

            <nav className="flex flex-col gap-2">
                {menus.map(({ id, nome, Icon }) => (
                    <button
                        key={id}
                        className={estilo(id)}
                        onClick={() => onNavigate(id)}
                    >
                        <Icon size={20} />
                        {nome}
                    </button>
                ))}
            </nav>

            <div className="mt-auto flex flex-col gap-2">
                <button
                    className={estilo("configuracoes")}
                    onClick={() => onNavigate("configuracoes")}
                >
                    <Settings size={20} />
                    Configurações
                </button>

                <button
                    className={estilo("ajuda")}
                    onClick={() => onNavigate("ajuda")}
                >
                    <CircleHelp size={20} />
                    Ajuda
                </button>

                <div className="border-t border-slate-800 my-3" />

                <button
                    onClick={onLogout}
                    className="flex items-center gap-3 p-3 rounded-lg text-red-400 hover:bg-red-500/10"
                >
                    <LogOut size={20} />
                    Sair
                </button>
            </div>
        </aside>
    );
}
