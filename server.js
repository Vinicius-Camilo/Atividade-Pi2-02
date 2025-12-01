require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDatabase = require('./config/database');
const gameRoutes = require('./routes/gameRoutes');
const errorHandler = require('./middlewares/errorHandler');
const requestLogger = require('./middlewares/requestLogger');

// Inicializar o app Express
const app = express();

// Conectar ao banco de dados
connectDatabase();

// Middlewares globais
app.use(cors()); // Habilita CORS para permitir requisições de outras origens
app.use(express.json()); // Parse de JSON no body das requisições
app.use(express.urlencoded({ extended: true })); // Parse de dados URL-encoded

// Middleware de logging (opcional - bônus)
app.use(requestLogger);

// Rota de health check
app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: '🎮 API de Games está funcionando!',
    version: '1.0.0',
    endpoints: {
      games: '/api/games'
    }
  });
});

// Rotas da API
app.use('/api/games', gameRoutes);

// Rota 404 - Não encontrada
app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    error: 'Rota não encontrada',
    message: `A rota ${req.originalUrl} não existe nesta API`
  });
});

// Middleware de tratamento de erros (deve ser o último)
app.use(errorHandler);

// Configuração da porta
const PORT = process.env.PORT || 3000;

// Iniciar o servidor
app.listen(PORT, () => {
  console.log(`🚀 Servidor rodando na porta ${PORT}`);
  console.log(`📍 Acesse: http://localhost:${PORT}`);
  console.log(`🎮 API de Games: http://localhost:${PORT}/api/games`);
});

// Tratamento de erros não capturados
process.on('unhandledRejection', (err) => {
  console.error('❌ Erro não tratado:', err);
  process.exit(1);
});
