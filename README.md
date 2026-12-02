# Sucuri: quiz de revisão de programação web

Aplicação para cadastrar perguntas de múltipla escolha por tema e responder a um quiz, com o total de acertos conferido pela API.

**Stack:** TypeScript · Bun · SQLite (SQL puro) · React + Vite

## Como rodar

Precisa ter o [Bun](https://bun.sh) e o Git instalados.

```bash
git clone https://github.com/guisosi/Sucuri.git
cd Sucuri
bun install
bun run dev:api
```

Em outro terminal, coloque os temas e as perguntas de exemplo:

```bash
bun run banco:popular
```

A seed inclui 5 perguntas para cada tema: React, SQLite, JavaScript e HTML e CSS (20 perguntas no total). Pode ser executada novamente sem duplicar os exemplos nem sobrescrever os cadastros existentes.

Teste em `http://localhost:3333/api/saude`.

Teste automático: `bun run test`.

## Documentação

O guia completo (pastas, banco, rotas e regras) está em [docs/DOCUMENTACAO.md](docs/DOCUMENTACAO.md).
