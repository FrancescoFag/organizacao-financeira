FinanTrack — Organização Financeira

Sobre o projeto

O FinanTrack é um sistema de organização financeira pessoal desenvolvido como projeto interdisciplinar, com o objetivo de auxiliar os usuários no controle de receitas, despesas e planejamento financeiro.

Funcionalidades

- Cadastro e login de usuários.
- Gerenciamento de receitas e despesas.
- Consulta de saldo atualizado.
- Dashboard com gráficos financeiros.
- Relatórios financeiros mensais.
- Controle de limite mensal de gastos.
- Separação das informações por usuário.

Tecnologias utilizadas

Back-end: Java 21, Spring Boot, Spring Security, Spring Data JPA e Maven.

Front-end: React, TypeScript, Vite, Tailwind CSS e Recharts.

Banco de dados: PostgreSQL.

Estrutura do projeto

- "src/" — Código-fonte do Back-end.
- "frontend/" — Interface do sistema.
- "database/" — Scripts SQL do banco de dados.

Como executar

1. Clonar o repositório

git clone https://github.com/FrancescoFag/organizacao-financeira.git
cd organizacao-financeira

2. Configurar o banco de dados

Crie um banco PostgreSQL chamado "organizacao_financeira" e execute o script SQL disponível na pasta "database".

3. Executar o Back-end

Na raiz do projeto, configure as variáveis de ambiente pelo PowerShell:

$env:DB_URL="jdbc:postgresql://localhost:5432/organizacao_financeira"
$env:DB_USER="postgres"
$env:DB_PASSWORD="SUA_SENHA"

Inicie a aplicação:

.\mvnw.cmd spring-boot:run

4. Executar o Front-end

Em outro terminal, execute:

cd frontend
npm ci
npm run dev -- --port 5173 --strictPort

5. Acessar o sistema

Com o Back-end, o Front-end e o banco de dados em execução, acesse:

http://localhost:5173

Desenvolvimento

Projeto interdisciplinar desenvolvido em equipe.

- Francesco — Back-end e integração.
- Vinicio — Front-end.
- Gustavo — Banco de dados.

Status do projeto

Desenvolvimento concluído, com Front-end, Back-end e banco de dados integrados e testados localmente.

Projeto desenvolvido para fins educacionais.
