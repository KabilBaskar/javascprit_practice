const express = require("express");
const User = require("./User");

const router = express.Router();

// Dynamic route
router.get("/user/:name", (req, res) => {
  res.send(`Hello, ${req.params.name}!`);
});
router.post("/echo", (req, res) => {
  res.json(req.body);
});
router.post("/users", async (req, res) => {
  try {
    const user = new User(req.body);
    await user.save();
    res.status(201).json(user);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;
