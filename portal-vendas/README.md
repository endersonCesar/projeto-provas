# 🛒 Portal Web Vendas

Sistema de vendas desenvolvido em React para gestão de produtos, clientes e pedidos.

## 🚀 Tecnologias

- **React 18** - Framework JavaScript
- **Vite** - Build tool
- **Material-UI** - Componentes UI
- **React Router** - Roteamento
- **SweetAlert2** - Alertas
- **Bootstrap** - Estilização
- **Docker** - Containerização

## 📦 Instalação e Execução

### Opção 1: Docker (Recomendado)
```bash
# Executar com Docker
./start.sh

# Ou manualmente
docker-compose up --build -d
```

📖 **[Ver guia completo do Docker](DOCKER.md)**

### Opção 2: Desenvolvimento Local
```bash
# Instalar dependências
npm install

# Executar em modo desenvolvimento
npm run dev

# Build para produção
npm run build
```

## 🌐 Acesso

- **Frontend:** http://localhost (Docker) ou http://localhost:5173 (dev)
- **API:** http://localhost:3033

## 📋 Funcionalidades

### 🏷️ Gestão de Produtos
- Cadastro com máscara de preço
- Validação de SKU único
- Busca e paginação
- Edição e exclusão

### 👥 Gestão de Clientes
- Validação de CPF/CNPJ
- Máscara de documentos
- Validação de email
- CRUD completo

### 📦 Gestão de Pedidos
- Criação de pedidos
- Seleção de clientes
- Adição de itens
- Cálculo automático de totais

## 🗂️ Estrutura do Projeto

```
src/
├── Components/         # Componentes reutilizáveis
│   └── Menu/          # Menu lateral
├── Routes/            # Configuração de rotas
├── Telas/             # Páginas da aplicação
│   ├── configuracao/  # Produtos e clientes
│   ├── estoque/       # Criação de pedidos
│   └── vendas/        # Gestão de vendas
├── requisicoes/       # Funções de API
└── utils/             # Utilitários
```

## 🔧 Configuração

### Variáveis de Ambiente
```bash
REACT_APP_API_URL=http://localhost:3033/
```

### API Integration
As requisições são feitas através dos módulos em `src/requisicoes/`:
- `estoque/` - Gestão de produtos
- `vendas/` - Gestão de pedidos
- `configuracoes/` - Configurações gerais

## 🐳 Docker

O projeto inclui configuração completa para Docker:
- **Dockerfile** - Build otimizado com Nginx
- **docker-compose.yml** - Orquestração com API
- **nginx.conf** - Configuração de produção

Ver **[DOCKER.md](DOCKER.md)** para instruções detalhadas.

## 📄 Scripts Disponíveis

```bash
npm run dev          # Servidor de desenvolvimento
npm run build        # Build de produção
npm run preview      # Preview do build
npm run lint         # Linting do código
```

## 🤝 Contribuição

1. Fork o projeto
2. Crie uma branch (`git checkout -b feature/nova-funcionalidade`)
3. Commit suas mudanças (`git commit -m 'Adiciona nova funcionalidade'`)
4. Push para a branch (`git push origin feature/nova-funcionalidade`)
5. Abra um Pull Request
