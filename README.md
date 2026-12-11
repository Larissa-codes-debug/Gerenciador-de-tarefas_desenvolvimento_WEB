Gerenciador de Tarefas
Aplicação web para organizar tarefas, usuários, equipes e atividades de uma organização. O sistema permite acompanhar responsáveis, prazos, prioridades, status e informações complementares das tarefas.
Sumário
1. Funcionalidades
2. Tecnologias e arquitetura
3. Estrutura de dados
4. Execução com Docker
5. Testes e validações
6. Limitações e próximas implementações
1. Funcionalidades
- Cadastro, login e controle de acesso por perfil.
- Gerenciamento de usuários, áreas, setores, funções e equipes.
- Criação, consulta, atualização e cancelamento de tarefas.
- Definição de responsáveis, participantes, prazos, prioridades e custos.
- Registro de observações, justificativas e histórico.
- Notificações e auditoria de operações.
- Dashboard e relatórios.
O sistema contempla os perfis ADMIN, GESTOR, SUPERVISOR e USUARIO, com permissões e escopos definidos no backend.
2. Tecnologias e arquitetura
Camada	Tecnologias
Backend	Node.js, Express 5
Frontend	React 19, Vite 8, React Router 7
Banco relacional	PostgreSQL 16
Banco documental	MongoDB 7, Mongoose 8
Autenticação	JWT e bcrypt
Comunicação HTTP	Axios
Infraestrutura	Docker Compose, Nginx e Caddy
Testes e qualidade	Node.js Test Runner e ESLint


A aplicação utiliza uma API REST em Node.js/Express e uma interface React. O PostgreSQL armazena os dados relacionais, enquanto o MongoDB guarda documentos como notificações, observações, justificativas, histórico, auditoria e refresh tokens.

O Caddy atua como proxy reverso para encaminhar as requisições ao frontend e à API.
3. Estrutura de dados
PostgreSQL: usuários, áreas, setores, funções, equipes, tarefas e seus relacionamentos.

MongoDB: notificações, observações, justificativas, histórico de tarefas, auditoria e refresh tokens.

As tarefas possuem informações como título, descrição, responsável, prazo, prioridade, status, percentual de atendimento e custos. Os status previstos são PENDENTE, EM_ANDAMENTO, CONCLUIDA e CANCELADA.

O backend aplica autenticação JWT, hash de senhas com bcrypt e verificações de autorização conforme o perfil do usuário.
4. Execução com Docker
Pré-requisitos
- Git
- Docker Engine ou Docker Desktop
- Docker Compose v2
Configuração
Na raiz do projeto, crie os arquivos de ambiente:
cp .env.example .env
cp backend/.env.example backend/.env
Preencha as credenciais e variáveis obrigatórias, incluindo as conexões dos bancos, JWT_SECRET e origens permitidas em CORS_ORIGINS. Não versione arquivos .env nem compartilhe segredos.
Inicialização
docker compose config --quiet
docker compose up --build -d
docker compose ps
Para criar o administrador inicial, configure ADMIN_EMAIL e ADMIN_PASSWORD no ambiente do backend e execute:
docker compose exec backend npm run seed
Endereços padrão
Recurso	Endereço
Aplicação web	http://localhost
API	http://localhost:3000/api
Health check	http://localhost:3000/api/health
Readiness	http://localhost:3000/api/ready
Grafana (monitoramento opcional)	http://localhost:3001


Para encerrar os serviços sem apagar os dados persistidos:
docker compose down
5. Testes e validações
Os comandos disponíveis no projeto incluem:

Backend
cd backend
npm test
npm run check
Frontend
cd frontend
npm ci
npm run lint
npm run build
Infraestrutura, na raiz:
docker compose config --quiet
docker compose up --build -d
docker compose ps
Os testes automatizados identificados no backend cobrem validação de ambiente e middleware de segurança. A execução dos comandos deve ser realizada no ambiente de entrega para registrar os resultados atuais; a presença dos scripts não significa que todas as funcionalidades já foram testadas.
6. Limitações e próximas implementações
Limitações identificadas
- As telas de tarefas e relatórios ainda utilizam dados demonstrativos; o dashboard também possui dados de fallback.
- O esquema PostgreSQL é inicializado por scripts SQL, sem migrações versionadas.
- As gravações no PostgreSQL e MongoDB não fazem parte de uma única transação; não foi identificada implementação de Outbox.
- A suíte de testes existente é limitada e não comprova todos os fluxos de negócio e permissões.
- O rate limiting utiliza memória local e não compartilha contadores entre múltiplas instâncias.
- Alguns arquivos de rotas separados não estão registrados individualmente no servidor; os cadastros são disponibilizados pelo endpoint genérico de catálogo.
Próximas implementações
1. Integrar tarefas, dashboard e relatórios completamente à API, removendo os dados estáticos.
2. Ampliar os testes automatizados para autenticação, CRUD, permissões e isolamento de dados entre usuários.
3. Implementar migrações versionadas para evoluir o banco com segurança.
4. Avaliar o padrão Transactional Outbox para melhorar a consistência entre operações relacionais e registros no MongoDB.
5. Revisar o armazenamento e a renovação de tokens, além das configurações de segurança para produção.
6. Implementar backups e testar a restauração do PostgreSQL e MongoDB.
7. Registrar evidências atualizadas de build, ESLint, testes e execução dos serviços Docker.
Esses itens representam melhorias a serem realizadas; não devem ser considerados funcionalidades concluídas até serem implementados e validados.
