const express = require('express');
const app = express();
const port = 3127;

app.use(express.json());

//Datos de prueba
let videojuegos = [
    {
        id: 1, 
        titulo: 'The Legend of Zelda: Breath of the Wild', 
        precio: '20'
    },
    {
        id: 2, 
        titulo: 'Super Mario Odyssey', 
        precio: '25'
    },
    {
        id: 3, 
        titulo: 'Minecraft', 
        precio: '15'
    },
    
    {
        id: 4, 
        titulo: 'Fortnite', 
        precio: '0'
    },
    {
        id: 5, 
        titulo: 'God of War', 
        precio: '30'
    },
];

app.get('/', (req, res) => {
    return res.json(videojuegos);
});

app.get('/videojuego/:id', (req, res) => {
    returnres,express.json([
        videojuegos[0],
        videojuegos[3],
       ] 
    );
});

app.post('/guardar-juego', (req, res) => {
    let nuevoJuego ={
        id: videojuegos.length + 1,
        titulo: req.body.titulo,
        precio: req.body.precio
    };
    videojuegos.push(nuevoJuego);
    return res.status(200).json(nuevoJuego);
    });



app.listen(port, () => {
    console.log(`Servidor escuchando en http://localhost:${port}`);
});

