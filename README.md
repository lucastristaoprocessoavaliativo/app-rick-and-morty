# Rick & Morty Explorer

Aplicação React para consulta de personagens da série Rick and Morty, desenvolvida como solução do desafio técnico frontend.

## Tecnologias

- React 19 + TypeScript
- Vite
- Tailwind CSS
- React Router
- TanStack React Query
- Axios
- Vitest + Testing Library
- Docker

## Funcionalidades

### Obrigatórias
- Listagem de personagens (nome, foto, espécie e status)
- Busca por nome
- Filtros por status e espécie
- Página de detalhes com nome, imagem, espécie, gênero, origem, localização e quantidade de episódios
- Estados de loading, erro e lista vazia

### Diferenciais
- Paginação
- Tema dark/light com persistência
- Layout responsivo
- Favoritos com LocalStorage
- React Query
- TypeScript
- Docker
- Testes automatizados

## Estrutura do projeto

```
src/
  components/   # Componentes reutilizáveis
  pages/        # Páginas da aplicação
  services/     # Integração com API
  hooks/        # Hooks customizados
  utils/        # Utilitários e constantes
  types/        # Tipagens TypeScript
```

## Como executar

### Pré-requisitos
- Node.js 20+
- npm

### Instalação e execução local

```bash
npm install
npm run dev
```

Acesse: http://localhost:5173

### Build de produção

```bash
npm run build
npm run preview
```

### Testes

```bash
npm test
```

### Docker

```bash
docker compose up --build
```

Acesse: http://localhost:8080

## API utilizada

- Base: https://rickandmortyapi.com/api
- Documentação: https://rickandmortyapi.com/documentation

## Deploy (opcional)

O projeto pode ser publicado em Vercel ou Netlify:

1. Conecte o repositório GitHub
2. Configure o build command: `npm run build`
3. Configure o output directory: `dist`

## Autor

Desenvolvido para processo seletivo frontend.
