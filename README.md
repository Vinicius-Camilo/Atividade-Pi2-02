# 🎮 API de Games

API REST para gerenciamento de uma coleção de games, desenvolvida com Node.js, Express e MongoDB Atlas.

##  Funcionalidades

A API implementa um CRUD completo para gerenciar games:

- ✅ **Criar** um novo game
- ✅ **Listar** todos os games cadastrados
- ✅ **Buscar** um game específico pelo ID
- ✅ **Atualizar** informações de um game existente
- ✅ **Deletar** um game pelo ID

##  Tecnologias Utilizadas

- **Node.js** - Ambiente de execução JavaScript
- **Express.js** - Framework web minimalista
- **MongoDB Atlas** - Banco de dados NoSQL em nuvem
- **Mongoose** - ODM (Object Data Modeling) para MongoDB
- **dotenv** - Gerenciamento de variáveis de ambiente
- **CORS** - Middleware para habilitar CORS
- **Nodemon** - Ferramenta de desenvolvimento para reinicialização automática

#  Estrutura Completa do Projeto

```
AtividadePratica02/
│
├── 📁 config/
│   └── 📄 database.js              # Configuração e conexão MongoDB Atlas
│
├── 📁 controllers/
│   └── 📄 gameController.js        # CRUD completo (Create, Read, Update, Delete)
│
├── 📁 middlewares/
│   ├── 📄 errorHandler.js          # Tratamento centralizado de erros
│   └── 📄 requestLogger.js         # Log de requisições (bônus)
│
├── 📁 models/
│   └── 📄 Game.js                  # Schema Mongoose com validações
│
├── 📁 routes/
│   └── 📄 gameRoutes.js            # Definição de todas as rotas
│
├── 📄 .env.example                 # Template de variáveis de ambiente
├── 📄 .gitignore                   # Arquivos ignorados pelo Git
├── 📄 package.json                 # Dependências e scripts
├── 📄 server.js                    # Arquivo principal da aplicação
├── 📄 README.md                    # Documentação completa
└── 📄 API_Games.postman_collection.json  # Coleção Postman para testes
```

##  Instalação e Configuração

### 1. Clonar o repositório

```bash
git clone https://github.com/Vinicius-Camilo/Atividade-Pi2-02.git
cd AtividadePratica02
```

### 2. Instalar as dependências

```bash
npm install
```

### 3. Configurar variáveis de ambiente

Crie um arquivo `.env` na raiz do projeto (use o `.env.example` como referência):

```env
PORT=3000
MONGODB_URI=mongodb+srv://<usuario>:<senha>@<cluster>.mongodb.net/<nome-banco>?retryWrites=true&w=majority
```

**Importante:** Substitua `<usuario>`, `<senha>`, `<cluster>` e `<nome-banco>` pelas suas credenciais do MongoDB Atlas.

### 4. Criar um cluster no MongoDB Atlas

1. Acesse [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Crie uma conta gratuita (se ainda não tiver)
3. Crie um novo cluster
4. Configure o acesso de rede (adicione seu IP ou permita acesso de qualquer lugar: 0.0.0.0/0)
5. Crie um usuário de banco de dados
6. Obtenha a string de conexão e adicione ao arquivo `.env`

### 5. Iniciar o servidor

**Modo desenvolvimento (com nodemon):**
```bash
npm run dev
```

**Modo produção:**
```bash
npm start
```

O servidor estará rodando em `http://localhost:3000`

##  Rotas da API

### Base URL
```
http://localhost:3000/api/games
```

### Endpoints

| Método | Endpoint | Descrição |
|--------|----------|-----------|
| POST | `/api/games` | Criar um novo game |
| GET | `/api/games` | Listar todos os games |
| GET | `/api/games/:id` | Buscar um game por ID |
| PUT | `/api/games/:id` | Atualizar um game |
| DELETE | `/api/games/:id` | Deletar um game |

### Estrutura de Dados (Schema)

```json
{
  "titulo": "The Legend of Zelda: Breath of the Wild",
  "genero": "Ação-Aventura",
  "plataforma": "Nintendo Switch",
  "lancamento": 2017
}
```

**Validações:**
- `titulo`: String obrigatória (2-100 caracteres)
- `genero`: String obrigatória (mínimo 2 caracteres)
- `plataforma`: String obrigatória (mínimo 2 caracteres)
- `lancamento`: Número obrigatório (ano entre 1950 e futuro próximo)

### Exemplos de Requisições

#### 1. Criar um novo game (POST)
```json
POST http://localhost:3000/api/games
Content-Type: application/json

{
  "titulo": "God of War",
  "genero": "Ação-Aventura",
  "plataforma": "PlayStation 5",
  "lancamento": 2022
}
```

**Resposta:**
```json
{
  "success": true,
  "message": "Game criado com sucesso",
  "data": {
    "_id": "6565a1b2c3d4e5f6a7b8c9d0",
    "titulo": "God of War",
    "genero": "Ação-Aventura",
    "plataforma": "PlayStation 5",
    "lancamento": 2022,
    "createdAt": "2025-12-01T12:00:00.000Z",
    "updatedAt": "2025-12-01T12:00:00.000Z"
  }
}
```

#### 2. Listar todos os games (GET)
```json
GET http://localhost:3000/api/games
```

**Resposta:**
```json
{
  "success": true,
  "count": 2,
  "data": [
    {
      "_id": "6565a1b2c3d4e5f6a7b8c9d0",
      "titulo": "God of War",
      "genero": "Ação-Aventura",
      "plataforma": "PlayStation 5",
      "lancamento": 2022,
      "createdAt": "2025-12-01T12:00:00.000Z",
      "updatedAt": "2025-12-01T12:00:00.000Z"
    }
  ]
}
```

#### 3. Buscar game por ID (GET)
```json
GET http://localhost:3000/api/games/6565a1b2c3d4e5f6a7b8c9d0
```

#### 4. Atualizar um game (PUT)
```json
PUT http://localhost:3000/api/games/6565a1b2c3d4e5f6a7b8c9d0
Content-Type: application/json

{
  "titulo": "God of War Ragnarök",
  "genero": "Ação-Aventura",
  "plataforma": "PlayStation 5",
  "lancamento": 2022
}
```

#### 5. Deletar um game (DELETE)
```json
DELETE http://localhost:3000/api/games/6565a1b2c3d4e5f6a7b8c9d0
```

**Resposta:**
```json
{
  "success": true,
  "message": "Game deletado com sucesso",
  "data": {}
}
```

##  Middlewares Implementados

### 1. Middlewares Globais

#### `express.json()`
- **Função:** Parse automático do corpo das requisições JSON
- **Uso:** Permite que a aplicação receba e interprete dados JSON no body

#### `express.urlencoded({ extended: true })`
- **Função:** Parse de dados URL-encoded
- **Uso:** Permite processar dados de formulários HTML

#### `cors()`
- **Função:** Habilita CORS (Cross-Origin Resource Sharing)
- **Uso:** Permite que a API seja acessada por aplicações frontend de diferentes origens

### 2. Middleware de Logging (`requestLogger.js`)

**Funcionalidade:**
- Registra informações sobre cada requisição HTTP recebida
- Captura método, URL, IP e timestamp
- Calcula e exibe o tempo de resposta
- Diferencia status codes com emojis visuais

**Benefícios:**
- Facilita o monitoramento da aplicação
- Ajuda na identificação de problemas
- Fornece métricas de performance

**Exemplo de saída:**
```
 [2025-12-01T12:00:00.000Z] POST /api/games - IP: ::1
 [2025-12-01T12:00:00.000Z] POST /api/games - Status: 201 - 45ms
```

### 3. Middleware de Erro Centralizado (`errorHandler.js`)

**Funcionalidade:**
- Captura e trata todos os erros da aplicação de forma centralizada
- Identifica diferentes tipos de erros:
  - **ValidationError:** Erros de validação do Mongoose
  - **CastError:** IDs inválidos
  - **Código 11000:** Duplicação de dados
  - **Erros genéricos:** Erros internos do servidor

**Benefícios:**
- Consistência nas respostas de erro
- Melhor experiência do desenvolvedor
- Facilita debug em desenvolvimento
- Oculta detalhes sensíveis em produção

**Exemplos de resposta:**

*ID Inválido:*
```json
{
  "success": false,
  "error": "ID inválido",
  "message": "O ID fornecido não é válido: abc123"
}
```

*Erro de Validação:*
```json
{
  "success": false,
  "error": "Erro de validação",
  "message": "O título do game é obrigatório, O gênero do game é obrigatório"
}
```

##  Desafios Encontrados

### 1. Configuração do MongoDB Atlas

**Solução:** 
- Documentei passo a passo o processo de criação do cluster
- Criei o arquivo `.env.example` com placeholders claros
- Adicionei logs detalhados na conexão para facilitar debug
- Implementei tratamento de erros específicos para conexão com o banco

### 2. Tratamento de Erros Centralizado


**Solução:**
- Implementei um middleware de erro centralizado que identifica cada tipo de erro
- Utilizei o método `next(error)` em todos os controllers para propagar erros
- Adicionei mensagens de erro claras e descritivas
- Diferenciei entre erros de desenvolvimento (com stack trace) e produção

### 3. Validação de Dados

**Solução:**
- Utilizei as validações nativas do Mongoose no schema
- Adicionei validação adicional nos controllers quando necessário
- Implementei middleware `pre('save')` para sanitização de dados (trim)
- Configurei `runValidators: true` nas operações de update

### 4. Organização do Código

**Solução:**
- Separei o código em camadas lógicas (models, controllers, routes, middlewares, config)
- Mantive cada arquivo com uma responsabilidade única
- Documentei todas as funções com JSDoc
- Criei uma estrutura de pastas intuitiva e fácil de navegar

### 5. Logging de Requisições

**Solução:**
- Criei um middleware leve que registra apenas informações essenciais
- Utilizei event listeners (`res.on('finish')`) para não bloquear o fluxo
- Adicionei emojis visuais para facilitar a identificação rápida de problemas
- Calculei e exibi o tempo de resposta para monitorar performance

##  Testando a API

### Com Postman

1. Importe as requisições ou crie manualmente seguindo os exemplos acima
2. Configure o ambiente para usar `http://localhost:3000`
3. Teste todas as rotas na seguinte ordem:
   - POST (criar games)
   - GET (listar todos)
   - GET/:id (buscar um específico)
   - PUT/:id (atualizar)
   - DELETE/:id (deletar)

### Com cURL

**Criar um game:**
```bash
curl -X POST http://localhost:3000/api/games \
  -H "Content-Type: application/json" \
  -d '{
    "titulo": "Elden Ring",
    "genero": "RPG",
    "plataforma": "Multi-plataforma",
    "lancamento": 2022
  }'
```

**Listar todos:**
```bash
curl http://localhost:3000/api/games
```

##  Observações

- A API utiliza timestamps automáticos (createdAt e updatedAt) em todos os documentos
- O campo `__v` (version key) do Mongoose foi removido para deixar as respostas mais limpas
- A aplicação está preparada para lidar com erros não capturados através do event listener `unhandledRejection`
- Em desenvolvimento, o stack trace dos erros é incluído nas respostas para facilitar debug