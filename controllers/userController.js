const pool = require('../config/db');
const bcrypt = require('bcryptjs');

async function createUserByAdmin(req, res, next) {
  try {
    const { name, email, password, role } = req.body;
    if (!name || !email || !password || !role)
      return res.status(400).json({ error: 'name, email, password, role required' });

    if (!['admin', 'author', 'reader'].includes(role))
      return res.status(400).json({ error: 'Invalid role' });

    const [exists] = await pool.query('SELECT id FROM users WHERE email = ?', [email]);
    if (exists.length) return res.status(409).json({ error: 'Email already registered' });

    const hash = await bcrypt.hash(password, 10);
    const [result] = await pool.query(
      'INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)',
      [name, email, hash, role]
    );

    res.status(201).json({ id: result.insertId, name, email, role });
  } catch (err) {
    next(err);
  }
}

async function listUsers(req, res, next) {
  try {
    const [rows] = await pool.query('SELECT id, name, email, role, created_at FROM users ORDER BY id DESC');
    res.json(rows);
  } catch (err) {
    next(err);
  }
}

async function updateUserRole(req, res, next) {
  try {
    const { id } = req.params;
    const { role } = req.body;
    if (!['admin', 'author', 'reader'].includes(role))
      return res.status(400).json({ error: 'Invalid role' });

    const [result] = await pool.query('UPDATE users SET role = ? WHERE id = ?', [role, id]);
    if (!result.affectedRows) return res.status(404).json({ error: 'User not found' });
    res.json({ id: Number(id), role });
  } catch (err) {
    next(err);
  }
}

async function deleteUser(req, res, next) {
  try {
    const { id } = req.params;
    const [result] = await pool.query('DELETE FROM users WHERE id = ?', [id]);
    if (!result.affectedRows) return res.status(404).json({ error: 'User not found' });
    res.json({ message: 'User deleted' });
  } catch (err) {
    next(err);
  }
}

exports.createUserByAdmin = (req, res) => {
  res.json({ message: 'User registered!' });
};




module.exports = { createUserByAdmin, listUsers, updateUserRole, deleteUser };
