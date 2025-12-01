/**
 * Middleware de logging de requisições
 * Registra informações sobre cada requisição HTTP recebida
 */
const requestLogger = (req, res, next) => {
  const timestamp = new Date().toISOString();
  const method = req.method;
  const url = req.originalUrl || req.url;
  const ip = req.ip || req.connection.remoteAddress;

  console.log(`📝 [${timestamp}] ${method} ${url} - IP: ${ip}`);

  // Captura o tempo de resposta
  const startTime = Date.now();
  
  res.on('finish', () => {
    const duration = Date.now() - startTime;
    const statusCode = res.statusCode;
    const statusEmoji = statusCode >= 200 && statusCode < 300 ? '✅' : 
                        statusCode >= 400 && statusCode < 500 ? '⚠️' : '❌';
    
    console.log(`${statusEmoji} [${timestamp}] ${method} ${url} - Status: ${statusCode} - ${duration}ms`);
  });

  next();
};

module.exports = requestLogger;
