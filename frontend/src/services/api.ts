const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8080";

interface CsrfToken {
    headerName: string;
    token: string;
}

let csrfToken: CsrfToken | null = null;

export async function atualizarCsrf() {
    const response = await fetch(`${API_URL}/usuarios/csrf`, {
        credentials: "include"
    });

    if (!response.ok) {
        throw new Error("Erro ao obter token CSRF");
    }

    csrfToken = await response.json();
}

export async function api<T>(
    endpoint: string,
    method = "GET",
    body: unknown = null
): Promise<T> {
    const headers: Record<string, string> = {
        "Content-Type": "application/json"
    };

    if (["POST", "PUT", "DELETE", "PATCH"].includes(method)) {
        if (!csrfToken) await atualizarCsrf();

        if (csrfToken) {
            headers[csrfToken.headerName] = csrfToken.token;
        }
    }

    const response = await fetch(`${API_URL}${endpoint}`, {
        method,
        headers,
        credentials: "include",
        body: body !== null ? JSON.stringify(body) : undefined
    });

    if (!response.ok) {
        const erro = await response.json().catch(() => null);

        throw new Error(
            erro?.erro ||
            `Não foi possível concluir a operação (${response.status})`
        );
    }

    const texto = await response.text();

    return (texto ? JSON.parse(texto) : null) as T;
}
