const db = require("../config/db");

const User = {
  create: (user, callback) => {
    const query = `
      INSERT INTO users (name, email, password, role)
      VALUES (?, ?, ?, ?)
    `;
    db.query(
      query,
      [user.name, user.email, user.password, user.role || "user"],
      callback
    );
  },

  findByEmail: (email, callback) => {
    const query = "SELECT * FROM users WHERE email = ?";
    db.query(query, [email], callback);
  }
};

module.exports = User;
