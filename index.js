const express = require('express');
const { dbConnection } = require('./database/config');
require('dotenv').config();

// Crear el servidor de express
const app = express();

// Base de datos
dbConnection();

// Directorio público
app.use(express.static('public'));
app.use(express.json())

// Rutas
app.use('/api/auth', require('./routes/auth'));
// TODO: CRUD: Eventos


app.listen(process.env.PORT, () => {
    console.log(`Server running on port ${process.env.PORT}`)
})