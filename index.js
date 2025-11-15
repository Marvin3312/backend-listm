require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { connectDB, sql } = require('./db');

const app = express();
const port = process.env.PORT || 3000;

// Middlewares
app.use(cors());
app.use(express.json());

// --- Endpoints ---

// Endpoint para obtener todos los mensajes
app.get('/api/mensajes', async (req, res) => {
  try {
    const pool = await connectDB();
    // Se elimina el "ORDER BY" para evitar el error de columna inválida.
    const result = await pool.request().query('SELECT * FROM [dbo].[Chat_Mensaje]');
    res.status(200).json(result.recordset);
  } catch (err) {
    console.error('Error al consultar mensajes de la base de datos:', err);
    res.status(500).json({ message: 'Error interno del servidor al obtener los mensajes.' });
  }
});

// Endpoint raíz para verificar que el servidor está funcionando
app.get('/', (req, res) => {
  res.send('API de Mensajería está en funcionamiento.');
});

// Iniciar el servidor después de conectar a la BD
const startServer = async () => {
  await connectDB();
  app.listen(port, () => {
    console.log(`Servidor escuchando en http://localhost:${port}`);
  });
};

startServer();

