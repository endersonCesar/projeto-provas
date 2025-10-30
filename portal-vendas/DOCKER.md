# 🐳 Docker Setup - Portal Web Vendas

Este guia explica como executar o projeto usando Docker e Docker Compose.

## 📋 Pré-requisitos

- Docker instalado
- Docker Compose instalado
- Imagem da API disponível

## 🚀 Como usar

### Opção 1: Script automatizado
```bash
./start.sh
```

### Opção 2: Comandos manuais

1. **Construir e iniciar os containers:**
```bash
docker-compose up --build -d
```

2. **Parar os containers:**
```bash
docker-compose down
```

3. **Ver logs:**
```bash
docker-compose logs -f
```

4. **Ver logs de um serviço específico:**
```bash
docker-compose logs -f frontend
docker-compose logs -f api
```

## 🔧 Configuração

### Variáveis de Ambiente

Crie um arquivo `.env` baseado no `.env.example`:

```bash
cp .env.example .env
```

Edite as variáveis conforme necessário:
- `REACT_APP_API_URL`: URL da API (padrão: http://localhost:3033/)

### Configuração da API

No `docker-compose.yml`, atualize a seção da API:

```yaml
api:
  image: api-vendas-api-vendas  
```

## 🌐 Acesso

- **Frontend:** http://localhost
- **API:** http://localhost:3033

## 📊 Monitoramento

### Ver status dos containers:
```bash
docker-compose ps
```

### Acessar container:
```bash
docker-compose exec frontend sh
docker-compose exec api sh
```

### Ver uso de recursos:
```bash
docker stats
```

## 🛠️ Desenvolvimento

### Rebuild apenas o frontend:
```bash
docker-compose build frontend
docker-compose up -d frontend
```

### Executar comandos no container:
```bash
docker-compose exec frontend npm install nova-dependencia
```

## 🐛 Troubleshooting

### Container não inicia:
```bash
docker-compose logs nome-do-servico
```

### Limpar cache do Docker:
```bash
docker system prune -a
```

### Remover todos os containers:
```bash
docker-compose down --volumes --remove-orphans
```

## 📁 Estrutura de Arquivos Docker

```
projeto/
├── Dockerfile              # Build do React
├── docker-compose.yml      # Orquestração dos serviços
├── nginx.conf              # Configuração do Nginx
├── .dockerignore           # Arquivos ignorados no build
├── .env.example            # Exemplo de variáveis de ambiente
└── start.sh                # Script de inicialização
```