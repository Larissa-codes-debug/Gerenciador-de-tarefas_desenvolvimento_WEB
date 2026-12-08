#!/usr/bin/env bash
set -euo pipefail

if [[ -e .env || -e backend/.env || -e frontend/.env ]]; then
  echo "Já existe .env na raiz ou no backend. Não sobrescrevendo segredos."
  exit 1
fi

for arquivo in .env.example backend/.env.example frontend/.env.example; do
  if [[ ! -f "$arquivo" ]]; then
    echo "Arquivo obrigatório não encontrado: $arquivo"
    exit 1
  fi
done

POSTGRES_PASSWORD="$(openssl rand -hex 32)"
APP_DB_PASSWORD="$(openssl rand -hex 32)"
MONGO_ROOT_PASSWORD="$(openssl rand -hex 32)"
MONGO_APP_PASSWORD="$(openssl rand -hex 32)"
GRAFANA_ADMIN_PASSWORD="$(openssl rand -hex 24)"
JWT_SECRET="$(openssl rand -hex 64)"
ADMIN_PASSWORD="$(openssl rand -hex 32)"

sed \
  -e "s|^POSTGRES_PASSWORD=.*|POSTGRES_PASSWORD=${POSTGRES_PASSWORD}|" \
  -e "s|^APP_DB_PASSWORD=.*|APP_DB_PASSWORD=${APP_DB_PASSWORD}|" \
  -e "s|^MONGO_ROOT_PASSWORD=.*|MONGO_ROOT_PASSWORD=${MONGO_ROOT_PASSWORD}|" \
  -e "s|^MONGO_APP_PASSWORD=.*|MONGO_APP_PASSWORD=${MONGO_APP_PASSWORD}|" \
  -e "s|^GRAFANA_ADMIN_PASSWORD=.*|GRAFANA_ADMIN_PASSWORD=${GRAFANA_ADMIN_PASSWORD}|" \
  .env.example > .env

sed \
  -e "s|^JWT_SECRET=.*|JWT_SECRET=${JWT_SECRET}|" \
  -e "s|^POSTGRES_PASSWORD=.*|POSTGRES_PASSWORD=${APP_DB_PASSWORD}|" \
  -e "s|^MONGODB_URI=.*|MONGODB_URI=mongodb://tarefas_app:${MONGO_APP_PASSWORD}@mongodb:27017/gerenciador_tarefas?authSource=gerenciador_tarefas|" \
  -e "s|^ADMIN_PASSWORD=.*|ADMIN_PASSWORD=${ADMIN_PASSWORD}|" \
  backend/.env.example > backend/.env

cp frontend/.env.example frontend/.env
chmod 600 .env backend/.env frontend/.env

echo "Arquivos .env criados com segredos aleatórios."
echo "Administrador: consulte ADMIN_EMAIL em backend/.env.example."
echo "A senha inicial está em backend/.env; guarde-a em local seguro."
echo "Não compartilhe nem versione arquivos .env."
