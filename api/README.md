# API

API para gerenciador de tarefas simples.

## Funcionamento

### Variáveis de Ambiente

Para armazenamento de tarefas a API precisa se conectar à um banco MySQL.
Por isso, deve configurar as seguintes váriaveis de ambiente no ficheiro `.env`:

| Nome    | Descrição                             |
| ------- | ------------------------------------- |
| DB_HOST | O `host` do banco                     |
| DB_PORT | A porta onde o banco recebe coneccões |
| DB_USER | O nome de usuário do banco            |
| DB_PASS | A senha do usuário                    |
| DB_NAME | O nome da base de dados               |

**Exemplo**:

```bash
cp .env.example .env
```

### Como Rodar

Uma vez configurada as váriaveis de ambiente para o banco, deve rodar os
seguintes commandos para iniciar o serviço:

1. Instalar dependecias:

```bash
composer install
```

2. Criar tabela na base de dados:

```bash
composer db
```

Será criado uma tabela `tasks` com os seguintes campos:

| Coluna      | Tipo         | Nullable | Chave | Default | Extra          |
| ----------- | ------------ | -------- | ----- | ------- | -------------- |
| id          | int          | NO       | PRI   | NULL    | auto_increment |
| title       | varchar(255) | NO       |       | NULL    |                |
| description | varchar(255) | NO       |       | NULL    |                |
| completed   | tinyint      | NO       |       | NULL    |                |
| created_at  | datetime     | NO       |       | NULL    |                |

3. Rodar o servidor:

```bash
composer serve
```

O servidor ficará a escutar na porta `8080` e expõe as seguintes rotas:

| Método | Rota          | Descrição                       |
| ------ | ------------- | ------------------------------- |
| POST   | `/tasks`      | Cria uma nova tarefa            |
| GET    | `/tasks`      | Lista todas as tarefas          |
| PATCH  | `/tasks/{id}` | Atualiza o status de uma tarefa |

### Criar tarefa

**Exemplo**:

```bash
curl 'http://localhost:8080/tasks' \
-H 'Content-type: application/json' \
-d '{"title":"buy milk","description":"bring milk from the store"}'
```

**Corpo da Requisição**:

| Campo       | Tipo   | Obrigatório | Validação   |
| ----------- | ------ | ----------- | ----------- |
| title       | string | sim         | length >= 2 |
| description | string | sim         | length >= 4 |

**Exemplo de resposta 200**:

```json
{
  "id": 1,
  "title": "buy milk",
  "description": "bring milk from the store",
  "completed": false,
  "created_at": "2026-01-31T15:02:51+00:00"
}
```

**Exemplo de resposta 400**:

```json
{
  "description": [
    "A descrição é obrigatória",
    "A descrição deve ter no mínimo 4 caratéres"
  ]
}
```

### Listar tarefas

**Exemplo**:

```bash
curl 'http://localhost:8080/tasks'
```

**Exemplo de resposta 200**:

```json
[
  {
    "id": 1,
    "title": "buy milk",
    "description": "bring milk from the store",
    "completed": false,
    "created_at": "2026-01-31T15:02:51+00:00"
  }
]
```

### Atualizar tarefa

**Exemplo**:

```bash
curl -X PATCH 'http://localhost:8080/tasks/1'
```

**Exemplo de resposta 200**:

```json
{
  "id": 1,
  "title": "buy milk",
  "description": "bring milk from the store",
  "completed": true,
  "created_at": "2026-01-31T15:02:51+00:00"
}
```

**Exemplo de resposta 404**:

```json
{
  "message": "404 Not Found",
  "exception": [
    {
      "type": "Slim\\Exception\\HttpNotFoundException",
      "code": 404,
      "message": "task not found",
      "file": "/api/src/App/Controllers/TaskController.php",
      "line": 63
    }
  ]
}
```

## Tecnologias Utilizadas

- PHP - linguagem de programação
- Composer - gerenciamento de dependência/autoload/script
- Slim 4 - framework
- Doctrine ORM - comunicação com o banco
- Valitron - validação de entrada
- Phpdotenv - caregamento de variáveis de ambiente
- PHP-DI - injeção de dependências

## Decisões Técnicas

Foi seguido uma arquitetura de código limpo, criando uma camada de `Core` e uma
de aplicação. A estrutura de ficheiros reflete isso:

```
public/
└── index.php                               # ponto de entrada da aplicação
src/
├── App/                                    # contêm o código de framework
│   ├── Controllers/
│   │   └── TaskController.php
│   ├── Middleware/
│   │   ├── AddJsonResponseHeader.php
│   │   └── EnableCORS.php
│   └── Repositories/
│       └── TaskRepository.php              # implementa Core\Interfaces\TaskRepositoryInterface
├── Core/                                   # contêm o código de domínio
│   ├── Entities/
│   │   └── Task.php                        # entidade
│   ├── Exceptions/
│   │   └── TaskNotFoundexception.php
│   ├── Interfaces/
│   │   └── TaskRepositoryInterface.php     # interface para separação de camada
│   └── Services/
│       └── TaskService.php                 # Implementa as regras de domínio
├── config.php                              # contêm as configurações da aplicação
├── definitions.php                         # definições de Serviço a ser injetados para inversão de dependencia
└── routes.php                              # configuração das rotas
bin/
└── doctrine                                # script para interagir com banco atravéz de Doctrine ORM
```

## Tempo Aproximado

Todo o projeto (incluido frontend, backend e configuração docker), levou cerca de
32 horas para ser feito. Na API, por essa ser a minha primeira vez utilizando o
framework Slim 4, tive de gastar um tempo maior em pesquisa, pelo que em aproximação
devo ter gasto 2/3 do tempo apenas na API, aproximadamente 21 horas.
