const db = require("../config/db");

const Auth = {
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
};

module.exports = Auth;
