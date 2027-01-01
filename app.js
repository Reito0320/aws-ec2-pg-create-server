const express = require('express');
const db = require('./db');

const app = express();

app.get('/', (_, res) => {
  return res.json({
    message: 'Hello express!!'
  });
});

app.get('/api/users', async (_, res) => {
  const data = await db.query('SELECT * FROM users');
  return res.json(data.rows);
});

app.get('/api/users/:id', async (req, res) => {
  const id = req.params.id ? Number(req.params.id) : undefined;

  if (!id) {
    return res.json({
      message: '無効な入力です。',
      data: null
    });
  }

  const data = await db.query('SELECT * FROM users where id = $1', [id]);
  return res.json(data.rows);
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log('listening server!! on port 3000');
});
