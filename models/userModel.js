const db = require("../config/db");

const User = {
  getAll: (result) => {
    db.query("SELECT id, email, company, role FROM users", (err, res) => {
      // 🚨 Notice: exclude password for security
      if (err) result(err, null);
      else result(null, res);
    });
  },

  getById: (id, result) => {
    db.query(
      "SELECT id, email, company, role FROM users WHERE id = ?",
      [id],
      (err, res) => {
        if (err) result(err, null);
        else result(null, res[0]);
      }
    );
  },

  getByEmail: (email, result) => {
    db.query("SELECT * FROM users WHERE email = ?", [email], (err, res) => {
      if (err) result(err, null);
      else result(null, res[0]);
    });
  },

  create: (data, result) => {
    db.query("INSERT INTO users SET ?", data, (err, res) => {
      if (err) result(err, null);
      else result(null, { id: res.insertId, ...data });
    });
  },

  update: (id, data, result) => {
    db.query("UPDATE users SET ? WHERE id = ?", [data, id], (err, res) => {
      if (err) result(err, null);
      else result(null, res);
    });
  },

  delete: (id, result) => {
    db.query("DELETE FROM users WHERE id = ?", [id], (err, res) => {
      if (err) result(err, null);
      else result(null, res);
    });
  },
};

module.exports = User;
