const db = require('../config/database');

class User {
  static findByEmail(email) {
    // SQL injection vulnerable
    return new Promise((resolve, reject) => {
      const query = `SELECT * FROM users WHERE email = '${email}'`;
      db.query(query, (err, results) => {
        if (err) reject(err);
        else resolve(results[0]);
      });
    });
  }

  static findById(id) {
    return new Promise((resolve, reject) => {
      const query = `SELECT * FROM users WHERE id = ${id}`;
      db.query(query, (err, results) => {
        if (err) reject(err);
        else resolve(results[0]);
      });
    });
  }

  static create(userData) {
    const { username, email, password, role } = userData;
    return new Promise((resolve, reject) => {
      const query = `INSERT INTO users (username, email, password, role) VALUES ('${username}', '${email}', '${password}', '${role}')`;
      db.query(query, (err, result) => {
        if (err) reject(err);
        else resolve({ id: result.insertId, username, email, role });
      });
    });
  }

  static delete(id) {
    return new Promise((resolve, reject) => {
      const query = `DELETE FROM users WHERE id = ${id}`;
      db.query(query, (err) => {
        if (err) reject(err);
        else resolve();
      });
    });
  }
}

module.exports = User;
