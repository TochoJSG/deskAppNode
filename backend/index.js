//const express = require('express');
import express from 'express';
//const cors = require('cors');
import cors from 'cors';
//const routes = require('./routes'); // Asegúrate de que este archivo existe
import router from './routes.js';

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

app.use('/api', router);//routes

app.listen(PORT, () => {
  console.log(`Servidor backend corriendo en http://localhost:${PORT}`);
});