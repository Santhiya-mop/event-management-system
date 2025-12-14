const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");

require("./config/db");

const authRoutes = require("./routes/auth.routes");
const eventRoutes = require("./routes/event.routes");

const app = express();

// Middlewares
app.use(cors());
app.use(bodyParser.json());


// Test API
app.get("/api/health", (req, res) => {
  res.json({ status: "Backend is running" });
});

console.log("Mounting auth routes");

app.use("/api/auth", authRoutes);
app.use("/api/events", eventRoutes);

// Server start
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
