const fs = require('fs');
const path = require('path');
const file = path.join(__dirname, '..', 'data', 'posts.json');

function readPosts() {
  try {
    const raw = fs.readFileSync(file, 'utf8');
    return JSON.parse(raw);
  } catch (e) {
    return [];
  }
}
function writePosts(posts) {
  fs.writeFileSync(file, JSON.stringify(posts, null, 2), 'utf8');
}

exports.getAll = (req, res) => {
  const posts = readPosts();
  res.status(200).json({ exito: true, datos: posts });
};

exports.getById = (req, res) => {
  const id = parseInt(req.params.id);
  const posts = readPosts();
  const p = posts.find(x => x.id === id);
  if (!p) return res.status(404).json({ exito: false, mensaje: 'Post no encontrado' });
  res.json({ exito: true, datos: p });
};

exports.create = (req, res) => {
  const { title, body, author } = req.body;
  if (!title || !body) return res.status(400).json({ exito: false, mensaje: 'Faltan campos' });

  const posts = readPosts();
  const newId = posts.length ? Math.max(...posts.map(p => p.id)) + 1 : 1;
  const nuevo = { id: newId, title, body, author: author || 'Anon', createdAt: new Date().toISOString() };
  posts.push(nuevo);
  writePosts(posts);
  res.status(201).json({ exito: true, datos: nuevo });
};

exports.update = (req, res) => {
  const id = parseInt(req.params.id);
  const updates = req.body;
  const posts = readPosts();
  const idx = posts.findIndex(p => p.id === id);
  if (idx === -1) return res.status(404).json({ exito: false, mensaje: 'Post no existe' });
  posts[idx] = { ...posts[idx], ...updates, id };
  writePosts(posts);
  res.json({ exito: true, datos: posts[idx] });
};

exports.remove = (req, res) => {
  const id = parseInt(req.params.id);
  const posts = readPosts();
  const idx = posts.findIndex(p => p.id === id);
  if (idx === -1) return res.status(404).json({ exito: false, mensaje: 'Post no existe' });
  const eliminado = posts.splice(idx, 1)[0];
  writePosts(posts);
  res.json({ exito: true, datos: eliminado });
};
