const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware para que Express entienda JSON en el cuerpo de las peticiones (Body Parser)
app.use(express.json());

// Tu primera ruta (Endpoint)
app.get('/', (req, res) => {
  res.json({ mensaje: 'Servidor listo' });
});


let tiempos = [
    {id: 1, hora: '7:30'},
    {id: 2, hora: '7:40'},
]


app.get('/api/tiempos', (req, res) => {
  res.json(tiempos);
});

app.get('/api/tiempos/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const tiempo = tiempos.find(p => p.id === id);
  
  if (!tiempo) {
    return res.status(404).json({ error: 'Tiempo no encontrado' });
  }
  res.json(tiempo);
});

app.post('/api/tiempos', (req, res) => {
  const { hora } = req.body;
  
  if (!hora) {
    return res.status(400).json({ error: 'Falta el campo' });
  }

  const nuevoTiempo = {
    id: tiempos.length + 1,
    hora
  };

  tiempos.push(nuevoTiempo);
  res.status(201).json(nuevoTiempo);
});






// Encender el servidor
app.listen(PORT, '0.0.0.0', () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});