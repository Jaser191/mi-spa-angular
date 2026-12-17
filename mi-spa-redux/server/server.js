// Punto 6: Aplicación Express que oficia de API simple en memoria (GET y POST JSON)
const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

let elementos = [
  { id: 1, nombre: 'Angular', descripcion: 'Framework SPA en TypeScript', votos: 2 },
  { id: 2, nombre: 'Express API', descripcion: 'Backend en memoria sin persistencia', votos: 1 }
];

app.get('/api/items', (req, res) => {
  res.json(elementos);
});

app.post('/api/items', (req, res) => {
  const { nombre, descripcion } = req.body;
  if (!nombre || !descripcion) {
    return res.status(400).json({ error: 'Nombre y descripción son requeridos' });
  }
  const nuevo = { id: Date.now(), nombre, descripcion, votos: 0 };
  elementos.push(nuevo);
  res.status(201).json(nuevo);
});

app.listen(PORT, () => {
  console.log(`API Express escuchando en http://localhost:${PORT}`);
});
