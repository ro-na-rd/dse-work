const pool = require('../config/db');

// Create
async function createPost(req, res, next) {
  try {
    const { title, content } = req.body;
    const [result] = await pool.query(
      'INSERT INTO posts (title, content, author_id) VALUES (?, ?, ?)',
      [title, content, req.user.id]
    );
    res.status(201).json({ id: result.insertId, title, content });
  } catch (err) { next(err); }
}

// Read all
async function listPosts(req, res, next) {
  try {
    let sql = 'SELECT * FROM posts';
    let params = [];
    if (req.user.role === 'author') {
      sql += ' WHERE author_id = ?';
      params.push(req.user.id);
    }
    const [rows] = await pool.query(sql, params);
    res.json(rows);
  } catch (err) { next(err); }
}

// Read single
async function getPostById(req, res, next) {
  try {
    const { id } = req.params;
    const [rows] = await pool.query('SELECT * FROM posts WHERE id = ?', [id]);
    if (!rows.length) return res.status(404).json({ error: 'Not found' });
    res.json(rows[0]);
  } catch (err) { next(err); }
}

// Update
async function updatePost(req, res, next) {
  try {
    const { id } = req.params;
    const { title, content } = req.body;
    const [result] = await pool.query(
      'UPDATE posts SET title = ?, content = ? WHERE id = ?',
      [title, content, id]
    );
    if (!result.affectedRows) return res.status(404).json({ error: 'Not found' });
    res.json({ id: Number(id), title, content });
  } catch (err) { next(err); }
}

// Delete
async function deletePost(req, res, next) {
  try {
    const { id } = req.params;
    const [result] = await pool.query('DELETE FROM posts WHERE id = ?', [id]);
    if (!result.affectedRows) return res.status(404).json({ error: 'Not found' });
    res.json({ message: 'Deleted successfully' });
  } catch (err) { next(err); }
}

module.exports = { createPost, listPosts, getPostById, updatePost, deletePost };
