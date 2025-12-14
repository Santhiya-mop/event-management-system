const db = require("../config/db");

const Event = {
  create: (event, callback) => {
    const query = `
      INSERT INTO events (title, description, event_date, location, created_by)
      VALUES (?, ?, ?, ?, ?)
    `;
    db.query(
      query,
      [
        event.title,
        event.description,
        event.event_date,
        event.location,
        event.created_by
      ],
      callback
    );
  },

  getAll: (callback) => {
    const query = "SELECT * FROM events";
    db.query(query, callback);
  }
};

module.exports = Event;
