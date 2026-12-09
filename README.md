# Gerenciador-de-tarefas_desenvolvimento_WEB
Desenvolver uma aplicação web completa utilizando a stack MERN (MongoDB, Express, React e Node.js), integrando interface, servidor e banco de dados, com atenção à segurança e boas práticas de engenharia de software.


## Validação antes da entrega

Na raiz do repositório, gere os arquivos de ambiente com segredos aleatórios:

```bash
bash scripts/gen-env.sh
```

O script cria `.env`, `backend/.env` e `frontend/.env` com permissões restritas. Não publique nem compartilhe esses arquivos.

Valide o backend:

```bash
cd backend
npm ci
npm run check
npm test
```

Valide o frontend:

```bash
cd ../frontend
npm ci
npm run lint
npm run build
```

Na raiz, valide a configuração e inicialize os serviços:

```bash
docker compose config --quiet
docker compose up --build -d
docker compose ps
```

O proxy Caddy é a entrada HTTP pública. PostgreSQL, MongoDB e backend não devem ser publicados diretamente para a internet. Em GitHub Codespaces, encaminhe a porta 80 do serviço `proxy` e defina a visibilidade dessa porta conforme a política de acesso da entrega.

### Provisionamento do administrador inicial

Após configurar os arquivos de ambiente, execute:

```bash
bash scripts/setup.sh
```

O script aguarda o backend ficar saudável, executa a inicialização do esquema e provisiona o administrador inicial com as credenciais presentes em `backend/.env`. O e-mail padrão de exemplo é `admin@empresa.local`; a senha é gerada aleatoriamente por `scripts/gen-env.sh` e deve ser consultada localmente no arquivo protegido `backend/.env`. Troque a senha após o primeiro acesso e não compartilhe esse arquivo.
