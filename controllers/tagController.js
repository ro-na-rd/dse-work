const pool = require('../config/db');

async function createTag(req, res, next) {
  try {
    const { name } = req.body;
    if (!name) return res.status(400).json({ error: 'name required' });
    const [result] = await pool.query('INSERT INTO tags (name) VALUES (?)', [name]);
    res.status(201).json({ id: result.insertId, name });
  } catch (err) {
    if (err.code === 'ER_DUP_ENTRY') return res.status(409).json({ error: 'Tag name must be unique' });
    next(err);
  }
}

async function listTags(req, res, next) {
  try {
    const [rows] = await pool.query('SELECT id, name, created_at FROM tags ORDER BY name ASC');
    res.json(rows);
  } catch (err) {
    next(err);
  }
}

async function updateTag(req, res, next) {
  try {
    const { id } = req.params;
    const { name } = req.body;
    if (!name) return res.status(400).json({ error: 'name required' });
    const [result] = await pool.query('UPDATE tags SET name = ? WHERE id = ?', [name, id]);
    if (!result.affectedRows) return res.status(404).json({ error: 'Tag not found' });
    res.json({ id: Number(id), name });
  } catch (err) {
    if (err.code === 'ER_DUP_ENTRY') return res.status(409).json({ error: 'Tag name must be unique' });
    next(err);
  }
}

async function deleteTag(req, res, next) {
  try {
    const { id } = req.params;
    const [result] = await pool.query('DELETE FROM tags WHERE id = ?', [id]);
    if (!result.affectedRows) return res.status(404).json({ error: 'Tag not found' });
    res.json({ message: 'Tag deleted' });
  } catch (err) {
    next(err);
  }
}

module.exports = { createTag, listTags, updateTag, deleteTag };
