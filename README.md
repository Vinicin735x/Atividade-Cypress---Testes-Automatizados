# Atividade Cypress Testes Automatizados

Atividade avaliativa da disciplina de **Engenharia de Software** do curso de Bacharelado em Sistemas de Informação do **CEFET-MG — Campus Varginha**, 1º semestre de 2026.

## 👥 Integrantes

- Pedro Lucca Caetano
- Vinícius Castelhano Mantovani
- Vitor Hugo Cavalcante

---

## 📋 Sobre o Projeto

Este repositório contém a implementação de testes automatizados end-to-end (E2E) utilizando o framework **Cypress** sobre uma aplicação **TodoMVC** — uma lista de tarefas clássica usada como base para demonstração de testes de interface.

A atividade é baseada no roteiro prático do repositório `mtov/roteiro-cypress` do Professor Marco Túlio Valente, adaptada pelo Professor Bruno Acre para a disciplina.

---

## 🛠️ Tecnologias Utilizadas

- [Cypress](https://www.cypress.io/) — Framework de testes E2E
- [TodoMVC](https://todomvc.com/) — Aplicação base para os testes
- JavaScript (ES5)
- Node.js / npm

---

## 🧪 Casos de Teste Implementados

O arquivo principal de testes é `cypress/e2e/spec.cy.js` e contém **7 casos de teste**:

| # | Descrição |
|---|-----------|
| 1 | Verifica se o app está abrindo corretamente |
| 2 | Insere uma tarefa e verifica se ela aparece na lista |
| 3 | Insere e deleta uma tarefa |
| 4 | Filtra tarefas completas e ativas *(bug corrigido)* |
| 5 | Insere múltiplas tarefas e verifica a contagem |
| 6 | Marca todas as tarefas como concluídas e verifica o filtro |
| 7 | Deleta uma tarefa específica entre várias e verifica as restantes |

---

## 🚀 Como Executar

### Pré-requisitos

- Node.js instalado
- npm instalado

### Instalação

```bash
# Clone o repositório
git clone https://github.com/seu-usuario/atividade-cypress-testes-automatizados.git

# Entre na pasta do projeto
cd atividade-cypress-testes-automatizados

# Instale as dependências
npm install

# Gere o build da aplicação
npm run build

# Inicie o servidor local
npm run dev
```

### Executando os Testes

Em um novo terminal, na raiz do projeto:

```bash
npx cypress open
```

Selecione **E2E Testing**, escolha o navegador **Chrome** e clique em **Start E2E Testing in Chrome**. Em seguida, clique no arquivo `spec.cy.js` para executar os testes.

---

## 🔧 Correção Realizada

O teste **"Filtra tarefas completas e ativas"** continha um erro de digitação: o texto esperado estava como `'Artigo da ES'` mas a tarefa havia sido criada como `'Artigo de ES'`. A asserção foi corrigida para corresponder ao valor real inserido.

---

## 📁 Estrutura do Projeto

```
atividade-cypress-testes-automatizados/
├── cypress/
│   └── e2e/
│       └── spec.cy.js       # Arquivo de testes
├── src/                     # Código-fonte da aplicação TodoMVC
├── node_modules/            # Dependências (ignorado pelo git)
├── cypress.config.js        # Configuração do Cypress
├── index.html               # Interface da aplicação
└── package.json
```