import "./App.css";
import { useEffect, useState } from "react";

import Sidebar from "./components/Sidebar";
import type { Pagina } from "./components/Sidebar";

import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";
import Transacoes from "./pages/Transacoes";
import Configuracoes from "./pages/Configuracoes";
import Contas from "./pages/Contas";
import Relatorios from "./pages/Relatorios";
import Ajuda from "./pages/Ajuda";

import {
    consultarPerfil,
    logout
} from "./services/usuarioService";

import type { Usuario } from "./services/usuarioService";

function App() {
    const [usuario, setUsuario] = useState<Usuario | null>(null);
    const [carregando, setCarregando] = useState(true);
    const [pagina, setPagina] = useState<Pagina>("dashboard");

    useEffect(() => {
        consultarPerfil()
            .then(setUsuario)
            .catch(() => setUsuario(null))
            .finally(() => setCarregando(false));
    }, []);

    async function sair() {
        try {
            await logout();
            setUsuario(null);
            setPagina("dashboard");
        } catch (e) {
            alert(e instanceof Error ? e.message : "Erro ao sair.");
        }
    }

    if (carregando) {
        return <p>Carregando...</p>;
    }

    if (!usuario) {
        return <Login onLogin={setUsuario} />;
    }

    return (
        <div className="flex min-h-screen bg-[#0B1120]">
            <Sidebar
                pagina={pagina}
                onNavigate={setPagina}
                onLogout={sair}
            />

            <main className="min-w-0 flex-1 p-8">

                {pagina === "dashboard" && <Dashboard />}

                {pagina === "transacoes" && <Transacoes />}

                {pagina === "contas" && (
                    <Contas usuario={usuario} />
                )}

                {pagina === "configuracoes" && (
                    <Configuracoes
                        usuario={usuario}
                        onAtualizar={setUsuario}
                    />
                )}

                {pagina === "relatorios" && <Relatorios />}

                {pagina === "ajuda" && <Ajuda />}

            </main>
        </div>
    );
}

export default App;