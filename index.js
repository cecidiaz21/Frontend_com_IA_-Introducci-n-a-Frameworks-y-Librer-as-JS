const express = require('express');
const app = express();
const port = 3127;

app.use(express.json());

//Datos de prueba
let videojuegos = [
    { id: 1, titulo: 'The Legend of Zelda: Breath of the Wild', precio: '20' },
    { id: 2, titulo: 'Super Mario Odyssey', precio: '25' },
    { id: 3, titulo: 'Minecraft', precio: '15' },
    { id: 4, titulo: 'Fortnite', precio: '0' },
    { id: 5, titulo: 'God of War', precio: '30' },
];

// GET general
app.get('/', (req, res) => {
    return res.json(videojuegos);
});

// GET por ID (corregido)
app.get('/videojuegos/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const juego = videojuegos.find(v => v.id === id);

    if (!juego) {
        return res.status(404).json({ error: 'Videojuego no encontrado' });
    }

    return res.json(juego);
});

// POST crear videojuego
app.post('/guardar-juego', (req, res) => {
    let nuevoJuego = {
        id: videojuegos.length + 1,
        titulo: req.body.titulo,
        precio: req.body.precio
    };

    videojuegos.push(nuevoJuego);
    return res.status(201).json(nuevoJuego);
});

// PUT (reemplazo total)
app.put('/actualizar-juego/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const index = videojuegos.findIndex(v => v.id === id);

    if (index === -1) {
        return res.status(404).json({ error: 'Videojuego no encontrado' });
    }

    // Reemplazo completo del objeto
    videojuegos[index] = {
        id: id,
        titulo: req.body.titulo,
        precio: req.body.precio
    };

    return res.json(videojuegos[index]);
});

// PATCH (actualización parcial)
app.patch('/cambiar-juego', (req, res) => {
    const { id, titulo, precio } = req.body;
    const juego = videojuegos.find(j => j.id === parseInt(id));

    if (!juego) {
        return res.status(404).json({ error: 'Videojuego no encontrado' });
    }

    if (titulo) juego.titulo = titulo;
    if (precio) juego.precio = precio;

    return res.status(200).json(juego);
});

// DELETE por ID// DELETE por ID (mejorado y con logs)
app.delete('/eliminar-juego/:id', (req, res) => {
    const id = Number(req.params.id); // Number es más robusto que parseInt en algunos casos
    console.log('Petición DELETE recibida para id:', id);

    if (Number.isNaN(id)) {
        console.log('ID inválido:', req.params.id);
        return res.status(400).json({ error: 'ID inválido' });
    }

    const index = videojuegos.findIndex(v => v.id === id);

    if (index === -1) {
        console.log('Videojuego no encontrado para id:', id);
        return res.status(404).json({ error: 'Videojuego no encontrado' });
    }

    const eliminado = videojuegos.splice(index, 1)[0]; // devuelve el elemento eliminado
    console.log('Videojuego eliminado:', eliminado);

    return res.status(200).json({
        mensaje: "Videojuego eliminado",
        eliminado
    });
});


// HEAD (solo cabeceras, sin cuerpo)
app.head('/videojuegos/:id', (req, res) => {
    res.set('X-Custom-Header', 'Información disponible');
    return res.status(200).end(); 
});

// OPTIONS (información de metodos permitidos)
app.options('/videojuegos/:id', (req, res) => {
    res.set('Allow', 'GET, POST, PATCH, DELETE, OPTIONS, HEAD');
    return res.status(200).end();
});


app.listen(port, () => {
    console.log(`Servidor escuchando en http://localhost:${port}`);
});
