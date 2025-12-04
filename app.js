require("dotenv").config()
const express = require('express');
const app = express();

const PORT = process.env.PORT || 3000;
console.log(PORT)
app.get('/', (req, res) => {
    res.send(`
        <h1>Curjo Express v3</h1>
        <p>prueba en puerto ${PORT}</p>
    `);
});

app.listen(PORT, () => {
    console.log(`Servidor: http:localhost:${PORT}`)
});