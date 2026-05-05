# Gestão Escolar

## Projeto de estudos

Este repositório é um **projeto de estudos** em desenvolvimento web com **Angular**. O tema é um gestor escolar fictício, usado como contexto para exercitar:

- componentes **standalone**, **lazy loading** e rotas;
- consumo de API REST via **`HttpClient`**;
- **CRUD** contra uma API mock (**json-server** persistindo em `db.json`);
- **testes unitários** (Jest), **lint** (ESLint) e **formatação** (Prettier);
- UI simples (sem biblioteca de componentes corporativa neste estágio).

**Não trate este código como produto pronto para produção.** Não há autenticação real, backend dedicado nem garantias de segurança, desempenho ou conformidade com regras de uma escola real — o foco é **aprendizado** e **experimentação**.

---

Aplicação desenvolvida com **Angular 19**, priorizando uma base enxuta e boas práticas comuns em projetos front-end.

---

## Funcionalidades

| Módulo        | Descrição                                         |
|---------------|---------------------------------------------------|
| Dashboard     | Visão geral com indicadores resumidos do sistema  |
| Alunos        | Cadastro e listagem de alunos matriculados        |
| Professores   | Cadastro e listagem do corpo docente              |
| Turmas        | Gerenciamento de turmas por série e turno         |
| Notas         | Registro e acompanhamento de notas por bimestre   |

---

## Tecnologias

- **Angular 19** — Framework principal (standalone components, lazy loading, control flow)
- **TypeScript 5.7** — Tipagem estrita habilitada
- **SCSS** — Estilos com BEM conventions
- **Jest + jest-preset-angular** — Testes unitários
- **ESLint + angular-eslint** — Qualidade de código
- **Prettier** — Formatação de código

---

## Pré-requisitos

- Node.js >= 20.x
- npm >= 10.x
- Angular CLI >= 19.x (`npm install -g @angular/cli`)

---

## Instalação

```bash
# Clone o repositório
git clone <url-do-repositorio>
cd gestao_escola

# Instale as dependências
npm install
```

---

## Scripts disponíveis

- `npm start`: inicia o servidor de desenvolvimento.
- `npm run api`: inicia o JSON Server (API mock em `http://localhost:3000`).
- `npm run dev`: sobe Angular + JSON Server em paralelo.
- `npm run build`: gera build padrão.
- `npm run build:prod`: gera build de produção.
- `npm test`: executa todos os testes unitários.
- `npm run test:watch`: executa testes em modo watch.
- `npm run test:coverage`: gera cobertura de testes.
- `npm run lint`: verifica problemas de lint.
- `npm run lint:fix`: corrige automaticamente problemas de lint.
- `npm run format`: formata arquivos com Prettier.
- `npm run format:check`: valida a formatação.

---

## API Mock com JSON Server

O projeto possui um simulador de API local com `json-server`.

### Arquivos de mock

- `db.json`: base de dados mock (alunos, professores, turmas e notas)
- `routes.json`: mapeamento de rotas com prefixo `/api`

### Rotas disponíveis (exemplos)

- `GET http://localhost:3000/api/alunos` (e `PATCH`/`DELETE` em `/api/alunos/:id`, conforme `routes.json`)
- `GET http://localhost:3000/api/professores`
- `GET http://localhost:3000/api/turmas`
- `GET http://localhost:3000/api/notas`
- `GET http://localhost:3000/api/dashboard`

> **Porta 3000:** se `npm run dev` falhar com `EADDRINUSE`, outro processo já está usando a porta. Encerre o processo (`json-server`/Node) ou altere a porta da API nos scripts e em `src/environments/`.

### Como executar

```bash
# Apenas API mock
npm run api

# API mock + app Angular em paralelo
npm run dev
```

---

## Estrutura de Pastas

```text
src/
└── app/
    ├── core/
    │   └── models/              # Interfaces e tipos de domínio
    │       ├── aluno.model.ts
    │       ├── professor.model.ts
    │       ├── turma.model.ts
    │       ├── nota.model.ts
    │       └── index.ts
    ├── shared/
    │   └── components/
    │       ├── page-header/     # Cabeçalho de página
    │       └── alert/           # Alertas de feedback (sucesso/erro)
    └── features/
        ├── dashboard/           # Módulo de visão geral
        ├── alunos/              # Módulo de alunos
        ├── professores/         # Módulo de professores
        ├── turmas/              # Módulo de turmas
        └── notas/               # Módulo de notas
```

### Convenções de nomenclatura

- **Pasta `core/`** — modelos de domínio, guards, interceptors e serviços globais
- **Pasta `shared/`** — componentes, pipes e diretivas reutilizáveis entre features
- **Pasta `features/`** — módulos funcionais isolados, carregados via lazy loading

---

## Testes

O projeto utiliza **Jest** com `jest-preset-angular` para testes unitários.

### Executar testes

```bash
# Todos os testes
npm test

# Modo watch (reexecuta ao salvar)
npm run test:watch

# Com cobertura de código
npm run test:coverage
```

### Cobertura mínima exigida

| Métrica      | Mínimo |
|--------------|--------|
| Branches     | 70%    |
| Functions    | 70%    |
| Lines        | 70%    |
| Statements   | 70%    |

O relatório HTML de cobertura é gerado em `coverage/`.

---

## Qualidade de Código

### ESLint

```bash
# Verificar
npm run lint

# Corrigir automaticamente
npm run lint:fix
```

Configuração: `eslint.config.js` (ESLint 9 flat config + angular-eslint + typescript-eslint)

### Prettier

```bash
# Formatar todos os arquivos src
npm run format

# Verificar formatação
npm run format:check
```

Configuração: `.prettierrc`

---

## Aliases de importação (path mapping)

Configure seu editor para reconhecer os aliases do `tsconfig.json`:

```typescript
import { Aluno } from '@core/models';
import { PageHeaderComponent } from '@shared/components/page-header/page-header.component';
import { DashboardComponent } from '@features/dashboard/dashboard.component';
```

---

## Ideias para continuar estudando

- [ ] Integrar **Angular Material** (ou outra biblioteca de UI)
- [ ] Substituir o mock por uma **API real** (Nest, .NET, etc.) e ambientes (`environment`)
- [ ] **Autenticação** com guards (`AuthGuard`) e interceptors (token)
- [ ] Formulários **reativos** (`ReactiveFormsModule`) em vez de templates nos modais
- [ ] Novos módulos de domínio (**frequência**, **relatórios**)
- [ ] **CI/CD** (GitHub Actions) rodando testes e lint

---

## MCP configurados (`.cursor/mcp.json`)

| MCP                    | Função                                              |
|------------------------|-----------------------------------------------------|
| `angular-cli`          | Geração de componentes e serviços via CLI           |
| `angular-toolkit`      | Utilitários Angular no assistente de IA             |
| `unit-test-generator`  | Geração automatizada de testes unitários            |

---

## Licença

Distribuído sob a licença MIT.
