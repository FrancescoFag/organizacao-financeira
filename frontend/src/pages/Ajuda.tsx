export default function Ajuda() {
    const perguntas = [
        {
            titulo: "Como cadastrar uma receita ou despesa?",
            resposta: "Acesse Transações, preencha os dados, selecione o tipo e a categoria e clique em Cadastrar transação."
        },
        {
            titulo: "Como editar ou excluir uma transação?",
            resposta: "Acesse Transações e utilize os botões Editar ou Excluir no histórico."
        },
        {
            titulo: "Como definir meu limite mensal?",
            resposta: "Acesse Configurações, informe o valor desejado e clique em Salvar limite."
        },
        {
            titulo: "Como acompanhar meus gastos?",
            resposta: "Acesse Dashboard ou Relatórios para visualizar seus indicadores financeiros."
        },
        {
            titulo: "Como sair da minha conta?",
            resposta: "Clique em Sair no menu lateral."
        }
    ];

    return (
        <div className="text-white space-y-6">
            <header>
                <h1 className="text-3xl font-bold">
                    Central de ajuda
                </h1>
                <p className="text-slate-400 mt-2">
                    Aprenda a utilizar o FinanTrack.
                </p>
            </header>

            {perguntas.map(item => (
                <details
                    key={item.titulo}
                    className="bg-slate-800 border border-slate-700 rounded-xl p-5"
                >
                    <summary className="font-semibold cursor-pointer">
                        {item.titulo}
                    </summary>

                    <p className="text-slate-400 mt-4">
                        {item.resposta}
                    </p>
                </details>
            ))}
        </div>
    );
}