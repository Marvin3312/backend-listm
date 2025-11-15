require('dotenv').config();
const sql = require('mssql');

const dbConfig = {
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  server: process.env.DB_SERVER,
  database: process.env.DB_DATABASE,
  options: {
    encrypt: true, // For Azure SQL
    trustServerCertificate: true // Change to true for local dev / self-signed certs
  }
};

let pool;

const connectDB = async () => {
  if (pool) {
    return pool;
  }
  try {
    pool = await sql.connect(dbConfig);
    console.log('Conectado a la base de datos SQL Server.');
    return pool;
  } catch (err) {
    console.error('Error en la conexión con la base de datos:', err);
    // Terminar el proceso si no se puede conectar a la BD
    process.exit(1); 
  }
};

module.exports = {
  connectDB,
  sql
};
