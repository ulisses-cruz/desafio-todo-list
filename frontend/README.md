# Frontend

Frontend web para gerenciador de tarefas simples.

## Funcionamento

### Variáveis de Ambiente

O frontend precisa da api para que possa funcionar.
Por isso, deve configurar a seguinte váriavel de ambiente no ficheiro `.env`:

| Nome         | Descrição                                   |
| ------------ | ------------------------------------------- |
| VITE_API_URL | endereço da API (ex: http://localhost:8080) |

**Exemplo**:

```bash
cp .env.example .env
```

### Como Rodar

Uma vez configurado o váriavel de ambiente para a API, deve rodar os
seguintes commandos para iniciar o serviço:

1. Instalar dependecias:

```bash
pnpm install
```

2. Rode o serviço

```bash
pnpm dev
```

O serviço ficará a escutar na porta `3000`. Visite o link [http://localhost:3000](http://localhost:300)

### Funcionalidades da Interface

1. Criar tarefas com um título e uma descrição; (o título e a descrição são obrigatórios)
2. Ver uma lista das tarefas criadas;
3. Clicar numa tarefa para completar/tornar pendente;
4. Existe um tratamento de erros, mostrando ao usuário o que saiu errado.
5. Existe indicação de `loading` sempre que algo esteje sendo executado (fetch/create/update).

## Tecnologias Utilizadas

- typescript - linguagem de programação
- pnpm - gerenciamento de dependencias
- react 18 - framework/livraria frontend
- shadcn/ui - componentes de UI
- tailwindcss - estilização
- zustand - gerenciamento de estado
- sooner - mensagem/alertas
- vite - builder/server
- lucide-react - icons
- react-router - roteamento

## Decisões Técnicas

Foi seguido uma estrutura de ficheiro basica gerado por `pnpm create vite@latest`.

```
.
├── components.json                 # configuração shadcn
├── Dockerfile
├── eslint.config.js
├── index.html                      # HTML base
├── package.json
├── pnpm-lock.yaml
├── README.md
├── src/
│   ├── components/
│   │   ├── Layout.tsx              # componente layout
│   │   ├── NewTaskBtn.tsx          # botão para criar tarefa
│   │   ├── TaskEmpty.tsx           # componente renderizado quando não existem tarefas
│   │   ├── TaskForm.tsx            # formulário para criação de tarefas
│   │   ├── TaskItem.tsx            # renderiza uma única tarefa
│   │   ├── TaskList.tsx            # utiliza TaskItem para renderizar lista de tarefas
│   │   ├── TaskLoading.tsx         # utiliza <Skeleton> para estado de loading de listagem de tarefas
│   │   └── ui/                     # componentes shadcn
│   │       ├── button.tsx
│   │       ├── card.tsx
│   │       ├── checkbox.tsx
│   │       ├── empty.tsx
│   │       ├── field.tsx
│   │       ├── input.tsx
│   │       ├── item.tsx
│   │       ├── label.tsx
│   │       ├── separator.tsx
│   │       ├── skeleton.tsx
│   │       ├── sonner.tsx
│   │       ├── spinner.tsx
│   │       └── textarea.tsx
│   ├── index.css                   # configuração tailwindcss + variaveis shadcn
│   ├── lib/
│   │   ├── api.ts                  # serviço para fazer requisição ao API
│   │   └── utils.ts                # gerado pelo shadcn
│   ├── main.tsx                    # ponto de entrada
│   ├── router.tsx                  # configuração de roteamento usando react-router
│   └── store/
│       └── useTaskStore.ts         # configuração estado utilizando zustand
├── tsconfig.app.json
├── tsconfig.json
├── tsconfig.node.json
└── vite.config.ts                  # configuração vite
```

## Tempo Aproximado

Todo o projeto (incluido frontend, backend e configuração docker), levou cerca de
32 horas para ser feito. Usei aproximadamente 10 horas no frontend.
