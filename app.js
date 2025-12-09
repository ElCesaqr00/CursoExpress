require("dotenv").config()
const express = require('express');
const bodyParser = require("body-parser");

const app = express();
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }))

const PORT = process.env.PORT || 3000;
console.log(PORT)

app.get('/', (req, res) => {
    res.send(`
        <h1>Curjo Express v3</h1>
        <p>prueba en puerto ${PORT}</p>
    `);
});

app.get(`/users/:id`, (req, res) => {
    const userId = req.params.id;
    res.send(`Mostrar numero ususario: ${userId}`)
});

app.get(`/search`, (req, res) => {
    const terms = req.query.termino || "No se especifica la término";
    const category = req.query.categoria || "No se especifica la categoria";
    
    
    res.send(
     `
     <h1> Resultados de buqueda </h1>
     <p>termino: ${terms}</p>
     <p>categoria: ${category}</p>
    `)

});

app.post(`/form`, (req, res) => {
    const name = req.body.nombre || `Anónimo`;
    const email = req.body.email || `No proporcionado`;
    res.json({
        message : `Datos recibidos`,
        data: {
            name,
            email
        }
    })
});

app.post(`/api/data`,(req, res) => {
    const data = req.body;

    if(!data || Object.keys(data).length ===0){
        return res.status(400).json( {error: `No se recibieron datos`});
        }
        res.status(201).json({
            message: `Datos recibidos`,
            data
        })
})

app.listen(PORT, () => {
    console.log(`Servidor: http://localhost:${PORT}`)
});