# Task Manager (Fullstack App)

Esta é uma aplicação Fullstack de gerenciamento de tarefas (To-Do List/Task Manager) contendo um backend em Node.js com Express e SQLite, e um frontend consumindo a API desenvolvido em React (com Vite).

## 🚀 Tecnologias Utilizadas

### Backend
- **Node.js** & **Express**
- **SQLite** (banco de dados local)
- **CORS**

### Frontend
- **React** (via **Vite**)
- **CSS** (Vanilla/Padrão)

---

## 💻 Como executar o projeto localmente

### Pré-requisitos
- Ter o [Node.js](https://nodejs.org/en/) instalado na sua máquina (preferencialmente a versão LTS).

### 1. Clonar e configurar o projeto

Abra o seu terminal e clone este repositório caso não tenha feito:
```bash
git clone https://github.com/SEU_USUARIO/NOME_DO_REPOSITORIO.git
cd ag-fullstack
```

### 2. Rodando o Backend (API)
Abra um terminal e acesse a pasta do backend:
```bash
cd backend
```

Instale as dependências:
```bash
npm install
```

Inicie o servidor localmente:
```bash
node server.js
```
O servidor estará rodando em `http://localhost:3000` (ou na porta definida).

### 3. Rodando o Frontend (Aplicação Web)
Abra **outro** terminal (mantenha o backend rodando) e acesse a pasta do frontend:
```bash
cd frontend
```

Instale as dependências:
```bash
npm install
```

Inicie a aplicação de desenvolvimento do Vite:
```bash
npm run dev
```
O frontend estará acessível no link fornecido no terminal (geralmente `http://localhost:5173`).

---

## 🔧 Estrutura do Projeto

- `/backend`: Contém a API REST em Node.js com Express, a lógica de negócio, rotas e a configuração do SQLite (`db.js`, `server.js`).
- `/frontend`: Aplicação SPA em React com Vite que consome a API (`src/App.jsx`, `src/api.js`).

## 📝 Licença
Este projeto foi gerado para fins de estudo e portfólio. Fique à vontade para copiar e modificar.
