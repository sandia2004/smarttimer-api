const express = require('express');
const cors = require('cors'); // 🌟 1. Importamos el paquete CORS
const app = express();
const PORT = process.env.PORT || 3000;

// 🌟 2. Habilitar CORS para que tu Frontend (Live Server u otros) pueda conectarse
// Usamos '*' en desarrollo para permitir cualquier origen y evitar dolores de cabeza.
app.use(cors({
  origin: '*', 
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

// Middleware para que Express entienda JSON en el cuerpo de las peticiones (Body Parser)
app.use(express.json());

// Tu primera ruta (Endpoint)
app.get('/', (req, res) => {
  res.json({ mensaje: 'Servidor listo' });
});

let tiempos = [
  { id: 1, hora: '7:30' },
  { id: 2, hora: '7:40' },
];

let alarmaProgramada = {
  hora: "22:26"
};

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


// ==========================================
// NUEVOS ENDPOINTS: Para configurar la alarma
// ==========================================

// 1. GET /api/alarma -> El ESP32 llamará aquí para saber a qué hora sonar
app.get('/api/alarma', (req, res) => {
  res.json(alarmaProgramada);
});

// 2. POST /api/alarma -> Tu página web llamará aquí para cambiar la hora
app.post('/api/alarma', (req, res) => {
  const { hora } = req.body; // Se espera recibir un formato "HH:MM" (Ej: "07:30")

  if (!hora) {
    return res.status(400).json({ error: 'Falta el campo hora' });
  }

  // Validar formato básico HH:MM usando una expresión regular
  const formatoValido = /^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/.test(hora);
  if (!formatoValido) {
    return res.status(400).json({ error: 'Formato de hora inválido. Debe ser HH:MM' });
  }

  alarmaProgramada.hora = hora;

  console.log(`Nueva alarma configurada desde la web: ${hora}`);
  res.json({ mensaje: 'Alarma actualizada con éxito', alarma: alarmaProgramada });
});
// ==========================================


// Encender el servidor
app.listen(PORT, '0.0.0.0', () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});