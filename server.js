const express = require("express");
const bodyParser = require("body-parser");
const connectDB = require("./db.js");
const logger = require("./logger");
const userRoutes = require("./userRoutes");

const app = express();
const PORT = 3000;

app.use(bodyParser.json());
app.use(logger);

connectDB();

app.get("/", (req, res) => {
  res.send("Hello World.");
});
app.use("/", userRoutes);

app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
