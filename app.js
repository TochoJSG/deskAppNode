const express = require('express');
const cors = require('cors');
const routes = require('./backend/routes'); // Importa las rutas
const PORT = 5000;
const corsOptions = {
    origin: '*', // Permitir todos los dominios
    methods: ['GET', 'POST', 'PUT', 'DELETE'], //Métodos permitidos
    allowedHeaders: ['Content-Type'], // Cabeceras permitidas
  };
const app = express();
//app.use(cors());
app.use(cors(corsOptions));

app.use(express.json());
app.use('/api', routes); // Usa las rutas bajo el prefijo '/api'
app.listen(PORT, () => console.log('Servidor backend corriendo en http://localhost:5000'));