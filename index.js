// 1. Import json-server
const jsonServer = require('json-server');
const cors = require('cors');

// 2. Create server
const server = jsonServer.create();

// 3. Default middlewares 
const middlewares = jsonServer.defaults();

// 4. Router pointing to db.json
const router = jsonServer.router('db.json');

// 5. Use middlewares & router
server.use(cors());   
server.use(middlewares);  
server.use(router);    

// 6. Start server on port 3000
const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`JSON Server running at http://localhost:${PORT}`);
});
