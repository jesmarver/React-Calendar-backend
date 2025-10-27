const express = require('express');
require('dotenv').config();

// Crear el servidor de express
const app = express();

// Directorio público
app.use(express.static('public'));

// Rutas
// app.get('/', (req, res) => {

//     res.sendFile(`${__dirname}/public/index.html`)

// })


app.listen(process.env.PORT, () => {
    console.log(`Server running on port ${process.env.PORT}`)
})