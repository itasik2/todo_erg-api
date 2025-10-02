const jsonServer = require('json-server')
const server = jsonServer.create()
const router = jsonServer.router('db.json')
const middlewares = jsonServer.defaults()

const PORT = process.env.PORT || 3001;

// Подробные CORS настройки
server.use(middlewares)
server.use((req, res, next) => {
  // Разрешаем все домены
  res.header('Access-Control-Allow-Origin', '*')
  res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization')
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, PATCH, DELETE, OPTIONS')
  res.header('Access-Control-Allow-Credentials', 'true')
  
  // Обрабатываем preflight запросы
  if (req.method === 'OPTIONS') {
    return res.status(200).end()
  }
  
  next()
})

// Логирование запросов
server.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`)
  next()
})

server.use(router)

server.listen(PORT, '0.0.0.0', () => {
  console.log(`✅ JSON Server запущен на порту ${PORT}`)
  console.log(`🌐 Доступен по: http://0.0.0.0:${PORT}`)
  console.log(`📊 CORS разрешен для всех доменов`)
})