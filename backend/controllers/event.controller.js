const Event = require("../models/event.model");

exports.createEvent = (req, res) => {
  const { title, description, event_date, location, created_by } = req.body;

  if (!title || !event_date) {
    return res.status(400).json({ message: "Title and date are required" });
  }

  Event.create(
    { title, description, event_date, location, created_by },
    (err) => {
      if (err) return res.status(500).json({ message: "Event creation failed" });

      res.status(201).json({ message: "Event created successfully" });
    }
  );
};

exports.getEvents = (req, res) => {
  Event.getAll((err, results) => {
    if (err) return res.status(500).json({ message: "Failed to fetch events" });

    res.json(results);
  });
};
