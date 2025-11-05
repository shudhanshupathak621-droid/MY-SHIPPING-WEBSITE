const db = require('../config/db');

const Movie = {
  getAll: (callback) => {
    db.query('SELECT * FROM movies ORDER BY created_at DESC', callback);
  },

  getById: (id, callback) => {
    db.query('SELECT * FROM movies WHERE id = ?', [id], callback);
  },

  create: (title, description, image_url, video_url, callback) => {
    const sql = 'INSERT INTO movies (title, description, image_url, video_url) VALUES (?, ?, ?, ?)';
    db.query(sql, [title, description, image_url, video_url], callback);
  },

  update: (id, title, description, image_url, video_url, callback) => {
    const sql = 'UPDATE movies SET title = ?, description = ?, image_url = ?, video_url = ? WHERE id = ?';
    db.query(sql, [title, description, image_url, video_url, id], callback);
  },

  delete: (id, callback) => {
    const sql = 'DELETE FROM movies WHERE id = ?';
    db.query(sql, [id], callback);
  },
};

module.exports = Movie;
