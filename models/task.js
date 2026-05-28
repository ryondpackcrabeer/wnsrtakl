const db = require('../config/database');

class Task {
  static findByUserId(userId) {
    return new Promise((resolve, reject) => {
      const query = 'SELECT * FROM tasks WHERE user_id = ?';
      db.query(query, [userId], (err, results) => {
        if (err) reject(err);
        else resolve(results);
      });
    });
  }

  static findById(id) {
    return new Promise((resolve, reject) => {
      const query = 'SELECT * FROM tasks WHERE id = ?';
      db.query(query, [id], (err, results) => {
        if (err) reject(err);
        else resolve(results[0]);
      });
    });
  }

  static create(taskData) {
    const { title, description, status, priority, due_date, user_id } = taskData;
    return new Promise((resolve, reject) => {
      const query = 'INSERT INTO tasks (title, description, status, priority, due_date, user_id) VALUES (?, ?, ?, ?, ?, ?)';
      db.query(query, [title, description, status, priority, due_date, user_id], (err, result) => {
        if (err) reject(err);
        else resolve({ id: result.insertId, ...taskData });
      });
    });
  }

  static update(id, taskData) {
    const { title, description, status, priority, due_date } = taskData;
    return new Promise((resolve, reject) => {
      const query = 'UPDATE tasks SET title = ?, description = ?, status = ?, priority = ?, due_date = ? WHERE id = ?';
      db.query(query, [title, description, status, priority, due_date, id], (err) => {
        if (err) reject(err);
        else resolve();
      });
    });
  }

  static delete(id) {
    return new Promise((resolve, reject) => {
      const query = 'DELETE FROM tasks WHERE id = ?';
      db.query(query, [id], (err) => {
        if (err) reject(err);
        else resolve();
      });
    });
  }
}

module.exports = Task;
