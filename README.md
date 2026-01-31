# Lista de Tarefas (desafio)

Este é um monorepo simple que foi criado com o objectivo de responder um desafio
técnico para criar um gerenciador de tarefas (To-do list) incluindo frontend,
backend e configuração docker.

Foi configurado um `compose.yaml` com o objectivo de que, depois de clonado,
basta rodar `docker-compose up -d`, para configurar e rodar o projeto.

## Requisitos

- git
- docker
- docker-compose

## Como Rodar

```bash
docker-compose up -d
```

## O que este comando faz

- faz `pull` da imagem de MySQL, roda o serviço criando uma base de dados para teste,...
- faz `build` de uma imagem da API, cria um container da imagem, conecta com MySQL,
  conecta volume da pasta da API, escuta na porta `8080`,...
- faz `build` de uma imagem do frontend, cria container, connecta volume da pasta
  do frontend, conecta com API, escuta na porta `3000`,...

O comando pode levar alguns minutos para completar.

Depois que os `containers` estejam prontos visite [http://localhost:3000](http://localhost:3000)

## Outras informaçœs:

Para mais informação sobre o API, leia o [./api/README.md](./api/README.md).

Para mais informação sobre o frontend, leia o [./frontend/README.md](./frontend/README.md).

## Tempo Aproximado

Todo o projeto (incluido frontend, backend e configuração docker), levou cerca de
32 horas para ser feito. A API levou aproximadamente 20 horas, o frontend 10 horas
e a configuração de docker aproximadamente 2 horas.
