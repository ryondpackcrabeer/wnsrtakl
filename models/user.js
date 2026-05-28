const db = require('../config/database');

class User {
  static findByEmail(email) {
    return new Promise((resolve, reject) => {
      const query = 'SELECT * FROM users WHERE email = ?';
      db.query(query, [email], (err, results) => {
        if (err) reject(err);
        else resolve(results[0]);
      });
    });
  }

  static findById(id) {
    return new Promise((resolve, reject) => {
      const query = 'SELECT id, username, email, role, created_at FROM users WHERE id = ?';
      db.query(query, [id], (err, results) => {
        if (err) reject(err);
        else resolve(results[0]);
      });
    });
  }

  static create(userData) {
    const { username, email, password, role } = userData;
    return new Promise((resolve, reject) => {
      const query = 'INSERT INTO users (username, email, password, role) VALUES (?, ?, ?, ?)';
      db.query(query, [username, email, password, role || 'user'], (err, result) => {
        if (err) reject(err);
        else resolve({ id: result.insertId, username, email, role: role || 'user' });
      });
    });
  }

  static delete(id) {
    return new Promise((resolve, reject) => {
      const query = 'DELETE FROM users WHERE id = ?';
      db.query(query, [id], (err) => {
        if (err) reject(err);
        else resolve();
      });
    });
  }
}

module.exports = User;
