const express = require('express');
const { initDB, getDB } = require('./db');

const app = express();
app.use(express.json());

app.get('/tareas', async (req, res) => {
  const db = getDB();
  const tareas = await db.all('SELECT * FROM tareas');
  res.json(tareas);
});

app.get('/tareas/:id', async (req, res) => {
  const db = getDB();
  const tarea = await db.get('SELECT * FROM tareas WHERE id = ?', req.params.id);
  if (!tarea) return res.status(404).json({ error: 'No encontrada' });
  res.json(tarea);
});

app.post('/tareas', async (req, res) => {
  const db = getDB();
  const { titulo } = req.body;
  if (!titulo) return res.status(400).json({ error: 'El título es obligatorio' });

  const result = await db.run('INSERT INTO tareas (titulo) VALUES (?)', titulo);
  res.status(201).json({ id: result.lastID, titulo, completada: false });
});

app.put('/tareas/:id', async (req, res) => {
  const db = getDB();
  const { titulo, completada } = req.body;
  const result = await db.run(
    'UPDATE tareas SET titulo = ?, completada = ? WHERE id = ?',
    titulo, completada, req.params.id
  );
  if (result.changes === 0) return res.status(404).json({ error: 'No encontrada' });
  res.json({ id: req.params.id, titulo, completada });
});

app.delete('/tareas/:id', async (req, res) => {
  const db = getDB();
  const result = await db.run('DELETE FROM tareas WHERE id = ?', req.params.id);
  if (result.changes === 0) return res.status(404).json({ error: 'No encontrada' });
  res.status(204).send();
});

const PORT = 8001;

initDB().then(() => {
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Servidor corriendo en http://0.0.0.0:${PORT}`);
  });
});
