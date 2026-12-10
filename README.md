# Organização Financeira — Back-end

## Sobre o projeto

API REST desenvolvida para um projeto interdisciplinar de organização financeira pessoal. O sistema permite gerenciar receitas, despesas, categorias, saldo e limites mensais, além de disponibilizar relatórios financeiros.

## Tecnologias utilizadas

- Java 21
- Spring Boot
- Spring Data JPA
- Spring Security
- Hibernate
- PostgreSQL
- Maven
- BCrypt
- Git e GitHub

## Funcionalidades

- Cadastro e autenticação de usuários.
- Proteção de senhas com BCrypt.
- Controle de sessões e proteção CSRF.
- Cadastro, consulta, edição e exclusão de transações.
- Consulta de categorias.
- Cálculo de receitas, despesas e saldo.
- Configuração do limite mensal.
- Alertas de gastos.
- Relatórios financeiros.
- Validação dos dados recebidos.
- Proteção contra saldo negativo nas operações da API.
- Controle de operações financeiras simultâneas.

## Arquitetura

O projeto está organizado nas seguintes camadas:

- **Controller:** recebe as requisições HTTP.
- **Service:** contém as regras de negócio.
- **Repository:** realiza a comunicação com o banco de dados.
- **Model:** representa as entidades do sistema.
- **Config:** contém as configurações de segurança.
- **Exception:** realiza o tratamento de exceções.

## Como executar

### Pré-requisitos

- Java 21.
- PostgreSQL.
- IntelliJ IDEA ou outra IDE compatível.
- Git.

### Configuração

1. Clone o repositório:

   `git clone https://github.com/FrancescoFag/organizacao-financeira.git`

2. Abra o projeto na IDE.
3. Crie o banco de dados `organizacao_financeira`.
4. Execute o script SQL atualizado do projeto, incluindo tabelas, categorias, views e triggers.
5. Configure a variável de ambiente `DB_PASSWORD` com a senha do PostgreSQL.
6. Execute a classe `OrganizacaoFinanceiroApplication`.

A API estará disponível em:

`http://localhost:8080`

## Rotas da API

### Usuários

| Método | Rota | Função |
|---|---|---|
| POST | /usuarios/cadastro | Cadastrar usuário |
| POST | /usuarios/login | Realizar login |
| POST | /usuarios/logout | Encerrar sessão |
| GET | /usuarios/perfil | Consultar perfil |
| GET | /usuarios/csrf | Obter token CSRF |
| GET | /usuarios/{id}/limite | Consultar limite mensal |
| PUT | /usuarios/limite | Atualizar limite mensal |

### Transações

| Método | Rota | Função |
|---|---|---|
| GET | /transacoes | Listar transações |
| POST | /transacoes | Cadastrar transação |
| GET | /transacoes/{id} | Consultar transação |
| PUT | /transacoes/{id} | Editar transação |
| DELETE | /transacoes/{id} | Excluir transação |
| GET | /transacoes/saldo | Consultar saldo |
| GET | /transacoes/receitas | Consultar receitas |
| GET | /transacoes/despesas | Consultar despesas |

### Consultas por usuário

| Método | Rota |
|---|---|
| GET | /transacoes/usuario/{idUsuario} |
| GET | /transacoes/usuario/{idUsuario}/receitas |
| GET | /transacoes/usuario/{idUsuario}/despesas |
| GET | /transacoes/usuario/{idUsuario}/saldo |
| GET | /transacoes/usuario/{idUsuario}/gastos-mensais |
| GET | /transacoes/usuario/{idUsuario}/limite-restante |
| GET | /transacoes/usuario/{idUsuario}/alerta-limite |

### Categorias

| Método | Rota | Função |
|---|---|---|
| GET | /categorias | Listar categorias |
| GET | /categorias/{id} | Consultar categoria |

### Relatórios

| Método | Rota | Função |
|---|---|---|
| GET | /relatorios/mensal | Relatório mensal |
| GET | /relatorios/categorias | Gastos por categoria |
| GET | /relatorios/historico | Histórico mensal |
| GET | /relatorios/limite | Relatório de limite |
| GET | /relatorios/painel | Painel financeiro completo |

## Alertas financeiros

| Percentual utilizado | Situação |
|---|---|
| Abaixo de 60% | Normal |
| De 60% até abaixo de 80% | Atenção |
| De 80% até 100% | Em risco |
| Acima de 100% | Limite ultrapassado |

Caso o limite seja zero, o sistema retorna "Defina um limite".

## Integração com o Front-end

O Back-end está configurado para receber requisições do Front-end em:

`http://localhost:5173`

As requisições devem utilizar `credentials: "include"` para manter a sessão do usuário.

### Fluxo de autenticação

1. Consultar GET /usuarios/csrf.
2. Utilizar o token e o headerName retornados na requisição de login.
3. Realizar POST /usuarios/login.
4. Consultar novamente GET /usuarios/csrf após o login.
5. Enviar o token atualizado nas requisições POST, PUT e DELETE.
6. Obter um novo token após o logout, antes de realizar novas operações protegidas.

### Formato das requisições

**Cadastro de usuário:**

- nome: texto.
- email: endereço de e-mail.
- senha: mínimo de oito caracteres.
- saldoInicial: número não negativo.
- limiteMensal: número não negativo.

**Login:**

- email: endereço de e-mail.
- senha: texto.

**Cadastro e edição de transações:**

- descricao: texto.
- valor: número positivo.
- tipo: Entrada ou Saída.
- data: formato AAAA-MM-DD.
- idCategoria: identificador da categoria.

O identificador do usuário é definido pelo Back-end através da sessão.

**Atualização do limite mensal:**

Enviar diretamente um número no corpo JSON da requisição, por exemplo: 450.00.

## Códigos HTTP

| Código | Significado |
|---|---|
| 200 | Operação realizada com sucesso |
| 201 | Usuário cadastrado |
| 204 | Operação concluída sem conteúdo |
| 400 | Dados inválidos ou regra de negócio violada |
| 401 | Usuário não autenticado ou credenciais inválidas |
| 403 | Acesso proibido ou token CSRF inválido |
| 404 | Recurso não encontrado |
| 409 | Conflito de integridade no banco de dados |

## Desenvolvimento

Back-end desenvolvido por Francesco Fagundes como parte do projeto interdisciplinar de Organização Financeira.

## Status

Back-end implementado e testado localmente. Integração com o Front-end e alinhamento final do banco de dados pendentes.# Organização Financeira — Back-end

## Sobre o projeto

API REST desenvolvida para um projeto interdisciplinar de organização financeira pessoal. O sistema permite gerenciar receitas, despesas, categorias, saldo e limites mensais, além de disponibilizar relatórios financeiros.

## Tecnologias utilizadas

- Java 21
- Spring Boot
- Spring Data JPA
- Spring Security
- Hibernate
- PostgreSQL
- Maven
- BCrypt
- Git e GitHub

## Funcionalidades

- Cadastro e autenticação de usuários.
- Proteção de senhas com BCrypt.
- Controle de sessões e proteção CSRF.
- Cadastro, consulta, edição e exclusão de transações.
- Consulta de categorias.
- Cálculo de receitas, despesas e saldo.
- Configuração do limite mensal.
- Alertas de gastos.
- Relatórios financeiros.
- Validação dos dados recebidos.
- Proteção contra saldo negativo nas operações da API.
- Controle de operações financeiras simultâneas.

## Arquitetura

O projeto está organizado nas seguintes camadas:

- **Controller:** recebe as requisições HTTP.
- **Service:** contém as regras de negócio.
- **Repository:** realiza a comunicação com o banco de dados.
- **Model:** representa as entidades do sistema.
- **Config:** contém as configurações de segurança.
- **Exception:** realiza o tratamento de exceções.

## Como executar

### Pré-requisitos

- Java 21.
- PostgreSQL.
- IntelliJ IDEA ou outra IDE compatível.
- Git.

### Configuração

1. Clone o repositório:

   `git clone https://github.com/FrancescoFag/organizacao-financeira.git`

2. Abra o projeto na IDE.
3. Crie o banco de dados `organizacao_financeira`.
4. Execute o script SQL atualizado do projeto, incluindo tabelas, categorias, views e triggers.
5. Configure a variável de ambiente `DB_PASSWORD` com a senha do PostgreSQL.
6. Execute a classe `OrganizacaoFinanceiroApplication`.

A API estará disponível em:

`http://localhost:8080`

## Rotas da API

### Usuários

| Método | Rota | Função |
|---|---|---|
| POST | /usuarios/cadastro | Cadastrar usuário |
| POST | /usuarios/login | Realizar login |
| POST | /usuarios/logout | Encerrar sessão |
| GET | /usuarios/perfil | Consultar perfil |
| GET | /usuarios/csrf | Obter token CSRF |
| GET | /usuarios/{id}/limite | Consultar limite mensal |
| PUT | /usuarios/limite | Atualizar limite mensal |

### Transações

| Método | Rota | Função |
|---|---|---|
| GET | /transacoes | Listar transações |
| POST | /transacoes | Cadastrar transação |
| GET | /transacoes/{id} | Consultar transação |
| PUT | /transacoes/{id} | Editar transação |
| DELETE | /transacoes/{id} | Excluir transação |
| GET | /transacoes/saldo | Consultar saldo |
| GET | /transacoes/receitas | Consultar receitas |
| GET | /transacoes/despesas | Consultar despesas |

### Consultas por usuário

| Método | Rota |
|---|---|
| GET | /transacoes/usuario/{idUsuario} |
| GET | /transacoes/usuario/{idUsuario}/receitas |
| GET | /transacoes/usuario/{idUsuario}/despesas |
| GET | /transacoes/usuario/{idUsuario}/saldo |
| GET | /transacoes/usuario/{idUsuario}/gastos-mensais |
| GET | /transacoes/usuario/{idUsuario}/limite-restante |
| GET | /transacoes/usuario/{idUsuario}/alerta-limite |

### Categorias

| Método | Rota | Função |
|---|---|---|
| GET | /categorias | Listar categorias |
| GET | /categorias/{id} | Consultar categoria |

### Relatórios

| Método | Rota | Função |
|---|---|---|
| GET | /relatorios/mensal | Relatório mensal |
| GET | /relatorios/categorias | Gastos por categoria |
| GET | /relatorios/historico | Histórico mensal |
| GET | /relatorios/limite | Relatório de limite |
| GET | /relatorios/painel | Painel financeiro completo |

## Alertas financeiros

| Percentual utilizado | Situação |
|---|---|
| Abaixo de 60% | Normal |
| De 60% até abaixo de 80% | Atenção |
| De 80% até 100% | Em risco |
| Acima de 100% | Limite ultrapassado |

Caso o limite seja zero, o sistema retorna "Defina um limite".

## Integração com o Front-end

O Back-end está configurado para receber requisições do Front-end em:

`http://localhost:5173`

As requisições devem utilizar `credentials: "include"` para manter a sessão do usuário.

### Fluxo de autenticação

1. Consultar GET /usuarios/csrf.
2. Utilizar o token e o headerName retornados na requisição de login.
3. Realizar POST /usuarios/login.
4. Consultar novamente GET /usuarios/csrf após o login.
5. Enviar o token atualizado nas requisições POST, PUT e DELETE.
6. Obter um novo token após o logout, antes de realizar novas operações protegidas.

### Formato das requisições

**Cadastro de usuário:**

- nome: texto.
- email: endereço de e-mail.
- senha: mínimo de oito caracteres.
- saldoInicial: número não negativo.
- limiteMensal: número não negativo.

**Login:**

- email: endereço de e-mail.
- senha: texto.

**Cadastro e edição de transações:**

- descricao: texto.
- valor: número positivo.
- tipo: Entrada ou Saída.
- data: formato AAAA-MM-DD.
- idCategoria: identificador da categoria.

O identificador do usuário é definido pelo Back-end através da sessão.

**Atualização do limite mensal:**

Enviar diretamente um número no corpo JSON da requisição, por exemplo: 450.00.

## Códigos HTTP

| Código | Significado |
|---|---|
| 200 | Operação realizada com sucesso |
| 201 | Usuário cadastrado |
| 204 | Operação concluída sem conteúdo |
| 400 | Dados inválidos ou regra de negócio violada |
| 401 | Usuário não autenticado ou credenciais inválidas |
| 403 | Acesso proibido ou token CSRF inválido |
| 404 | Recurso não encontrado |
| 409 | Conflito de integridade no banco de dados |

## Desenvolvimento

Back-end desenvolvido por Francesco Fagundes como parte do projeto interdisciplinar de Organização Financeira.

## Status

Back-end implementado e testado localmente. Integração com o Front-end e alinhamento final do banco de dados pendentes.
## Variáveis de ambiente

- DB_URL: endereço do banco PostgreSQL.
- DB_USER: usuário do PostgreSQL.
- DB_PASSWORD: senha do PostgreSQL (obrigatória).

## Integração com o Front-end

- API disponível na porta 8080.
- Front-end autorizado na porta 5173 (localhost).
- Autenticação por sessão e proteção CSRF.
- Serviços JavaScript preparados.
- Pré-integração validada pelo navegador.
- Integração definitiva pendente.