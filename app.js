const express = require('express');
const cors = require('cors');
const helmet = require('helmet');

const postsRoutes = require('./routes/posts');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(helmet());
app.use(cors());
app.use(express.json());

app.use('/api/posts', postsRoutes);

app.get('/', (req, res) => {
  res.json({ mensaje: 'API Samuel Puerto 3203084', endpoints: ['/api/posts'] });
});

app.listen(PORT, () => {
  console.log(`Servidor escuchando en http://localhost:${PORT}`);
});
