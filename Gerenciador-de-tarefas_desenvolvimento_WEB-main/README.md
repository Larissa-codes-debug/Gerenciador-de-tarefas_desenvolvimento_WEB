# TaskFlow — Sistema de Gerenciamento de Tarefas

Sistema web desenvolvido para auxiliar empresas no gerenciamento, organização e acompanhamento das tarefas dos colaboradores.

O **TaskFlow** permite cadastrar, visualizar, organizar e acompanhar atividades, facilitando o controle das demandas e proporcionando aos gestores uma visão geral da distribuição das tarefas entre os colaboradores.

---

## Repositório

**GitHub:** https://github.com/Larissa-codes-debug/Gerenciador-de-tarefas_desenvolvimento_WEB

---

## 1. Funcionalidades

O sistema possui funcionalidades para:

- Cadastro e autenticação de usuários;
- Login e controle de acesso;
- Gerenciamento de tarefas;
- Atribuição de tarefas aos colaboradores;
- Definição de prioridade das atividades;
- Controle de status das tarefas;
- Visualização das tarefas cadastradas;
- Organização das atividades por colaboradores;
- Dashboard para acompanhamento das tarefas;
- Relatórios com filtros;
- Integração com PostgreSQL;
- Integração com MongoDB;
- API REST utilizando Node.js e Express;
- Interface web utilizando React e Vite;
- Execução dos serviços utilizando Docker Compose.

---

## 2. Tecnologias utilizadas

### Backend

- Node.js
- Express
- PostgreSQL
- MongoDB
- JWT
- Jest
- Docker

### Frontend

- React
- Vite
- React Router
- ESLint

### Infraestrutura

- Docker Compose
- Nginx
- Caddy
- PostgreSQL
- MongoDB

---

## 3. Arquitetura do projeto

O projeto é dividido em frontend, backend e serviços de banco de dados.

```text
TaskFlow
│
├── backend/
│   ├── src/
│   ├── tests/
│   ├── package.json
│   └── .env.example
│
├── frontend/
│   ├── src/
│   ├── public/
│   └── package.json
│
├── docker/
├── monitoring/
├── scripts/
├── docker-compose.yml
├── docker-compose.monitoring.yml
├── Caddyfile
├── postman_collection.json
├── .env.example
└── README.md
```

### Comunicação entre os serviços

```text
Usuário
   │
   ▼
Frontend React
   │
   ▼
Nginx / Caddy
   │
   ▼
API Backend
   │
   ├── PostgreSQL
   │
   └── MongoDB
```

---

## 4. Pré-requisitos

Antes de executar o projeto, é necessário ter instalado:

- Git
- Docker
- Docker Compose

Recomenda-se utilizar versões recentes dessas ferramentas.

---

## 5. Clonando o projeto

Clone o repositório:

```bash
git clone https://github.com/Larissa-codes-debug/Gerenciador-de-tarefas_desenvolvimento_WEB.git
```

Depois, entre na pasta do projeto disponível no ambiente:

```bash
cd Gerenciador-de-tarefas_desenvolvimento_WEB-main
```

> **Importante:** todos os comandos apresentados neste README devem ser executados a partir da pasta `Gerenciador-de-tarefas_desenvolvimento_WEB-main`.

Para confirmar a pasta atual:

```bash
pwd
```

Também é possível confirmar a estrutura com:

```bash
ls
```

A estrutura principal deve conter arquivos e pastas semelhantes a:

```text
Caddyfile
README.md
.env.example
backend/
frontend/
docker/
monitoring/
scripts/
docker-compose.yml
docker-compose.monitoring.yml
postman_collection.json
package-lock.json
```

---

## 6. Configuração das variáveis de ambiente

O projeto utiliza arquivos `.env` para armazenar configurações de ambiente.

Na raiz do projeto existe o arquivo:

```text
.env.example
```

E no backend:

```text
backend/.env.example
```

### Configuração da raiz

Copie o arquivo de exemplo:

```bash
cp .env.example .env
```

Depois, revise os valores de acordo com o ambiente de execução.

Entre as configurações utilizadas estão informações relacionadas a:

- PostgreSQL;
- MongoDB;
- CORS;
- domínio;
- endereço de rede;
- credenciais dos serviços.

### Configuração do backend

Copie o arquivo de exemplo do backend:

```bash
cp backend/.env.example backend/.env
```

Configure principalmente:

- `JWT_SECRET`;
- `ADMIN_EMAIL`;
- `ADMIN_PASSWORD`;
- configurações de PostgreSQL;
- configurações de MongoDB.

> **Importante:** não publique arquivos `.env` contendo senhas, tokens ou outras credenciais reais no GitHub.

---

## 7. Executando com Docker Compose

Com os arquivos de ambiente configurados, execute:

```bash
docker compose up --build -d
```

O comando realiza o build das imagens e inicia os serviços em segundo plano.

Para verificar o estado dos containers:

```bash
docker compose ps
```

Os serviços principais devem aparecer como `Up` ou `healthy`, conforme o serviço.

Para visualizar os logs:

```bash
docker compose logs --tail 50
```

Para acompanhar especificamente o backend:

```bash
docker compose logs backend --tail 50
```

---

## 8. Criação do usuário administrador

Depois que o backend estiver funcionando e as variáveis de ambiente estiverem configuradas, execute:

```bash
docker compose exec backend npm run seed
```

Esse comando executa a rotina de inicialização dos dados necessários, incluindo o usuário administrador configurado no ambiente.

As credenciais utilizadas devem ser as definidas em:

```text
backend/.env
```

---

## 9. Acesso à aplicação

Após iniciar os containers, a aplicação pode ser acessada pelo navegador.

### Frontend

```text
http://localhost:5173
```

### API

```text
http://localhost:3000/api
```

### Health Check

```text
http://localhost:3000/api/health
```

### Readiness Check

```text
http://localhost:3000/api/ready
```

Caso o monitoramento esteja habilitado:

### Grafana

```text
http://localhost:3001
```

> Dependendo da configuração do ambiente, as portas e URLs podem ser diferentes.

---

## 10. Execução do backend sem Docker

Para executar os testes ou trabalhar diretamente no backend, entre na pasta:

```bash
cd backend
```

Instale as dependências:

```bash
npm ci
```

Execute os testes:

```bash
npm test
```

Execute a verificação de sintaxe:

```bash
npm run check
```

Ao finalizar, volte para a raiz:

```bash
cd ..
```

---

## 11. Execução do frontend sem Docker

Entre na pasta do frontend:

```bash
cd frontend
```

Instale as dependências:

```bash
npm ci
```

Execute o lint:

```bash
npm run lint
```

Gere o build de produção:

```bash
npm run build
```

Depois:

```bash
cd ..
```

---

## 12. Testes e validação

### Backend

Os testes automatizados podem ser executados com:

```bash
docker compose exec backend npm test
```

Também é possível verificar o código com:

```bash
docker compose exec backend npm run check
```

### Frontend

O lint pode ser executado com:

```bash
cd frontend
npm run lint
```

O build pode ser validado com:

```bash
npm run build
```

Essas verificações ajudam a identificar erros de sintaxe, problemas de qualidade do código e falhas durante a compilação.

---

## 13. Coleção do Postman

O projeto possui uma coleção de requisições para testes da API:

```text
postman_collection.json
```

Ela pode ser importada no Postman para facilitar a validação dos endpoints do backend.

---

## 14. Monitoramento

O projeto possui arquivos relacionados ao monitoramento da aplicação:

```text
monitoring/
docker-compose.monitoring.yml
```

Esses recursos permitem acompanhar informações dos serviços e da aplicação por meio da infraestrutura de monitoramento configurada no projeto.

---

## 15. Segurança

Algumas práticas de segurança adotadas no projeto incluem:

- utilização de variáveis de ambiente para configurações sensíveis;
- utilização de `.env.example` para documentar as configurações necessárias;
- não versionamento de credenciais reais;
- autenticação utilizando JWT;
- controle de acesso às funcionalidades protegidas;
- separação entre frontend, backend e bancos de dados;
- execução dos serviços utilizando containers Docker.

---

## 16. Estrutura de dados

O sistema utiliza dois bancos de dados com finalidades diferentes.

### PostgreSQL

Utilizado para os dados estruturados da aplicação, como:

- usuários;
- tarefas;
- colaboradores;
- informações relacionadas ao gerenciamento das atividades.

### MongoDB

Utilizado para dados que necessitam de armazenamento documental e recursos relacionados ao sistema.

---

## 17. Limitações conhecidas

O projeto ainda pode receber melhorias futuras, como:

- ampliação dos filtros dos relatórios;
- melhorias na interface do dashboard;
- maior cobertura de testes automatizados;
- melhorias de observabilidade;
- refinamento das mensagens de erro;
- expansão das funcionalidades de gerenciamento de tarefas;
- melhorias de documentação da API.

Esses pontos não impedem a execução das funcionalidades principais do sistema.

---

## 18. Comandos principais

Todos os comandos devem ser executados a partir da pasta:

```text
Gerenciador-de-tarefas_desenvolvimento_WEB-main
```

### Iniciar o projeto

```bash
docker compose up --build -d
```

### Verificar containers

```bash
docker compose ps
```

### Ver logs

```bash
docker compose logs --tail 50
```

### Testar backend

```bash
docker compose exec backend npm test
```

### Verificar backend

```bash
docker compose exec backend npm run check
```

### Executar seed

```bash
docker compose exec backend npm run seed
```

### Parar os serviços

```bash
docker compose down
```

---

## 19. Checklist para entrega

- [x] Repositório disponível no GitHub
- [x] README.md incluído
- [x] Instruções de instalação documentadas
- [x] Instruções de configuração documentadas
- [x] Instruções de execução documentadas
- [x] Tecnologias utilizadas documentadas
- [x] Arquitetura do sistema documentada
- [x] Testes e validações documentados
- [x] Arquivo `.env.example` incluído
- [x] `backend/.env.example` incluído
- [x] Coleção do Postman incluída
- [x] Instruções para execução com Docker Compose incluídas
- [x] Limitações e possíveis melhorias documentadas

---

## 20. Resumo da execução

Para uma execução rápida do projeto:

```bash
cd Gerenciador-de-tarefas_desenvolvimento_WEB-main

cp .env.example .env
cp backend/.env.example backend/.env

docker compose up --build -d

docker compose ps

docker compose exec backend npm run seed
```

Depois, acesse:

```text
http://localhost:5173
```

O projeto estará disponível para utilização conforme as configurações definidas nos arquivos de ambiente.