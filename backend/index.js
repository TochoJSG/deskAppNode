const express = require('express');
const cors = require('cors');
const routes = require('./routes'); // Asegúrate de que este archivo existe

const app = express();
//const PORT = process.env.PORT || 5000;
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Rutas
app.use('/api', routes);

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`Servidor backend corriendo en http://localhost:${PORT}`);
});
