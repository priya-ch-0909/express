const express = require("express");
const app = express();

// Middleware to parse form/query data
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Example route with query parameters
app.get("/users", (req, res) => {
  const users = ["Priya", "Rahul", "Anita", "Vikram"];
  const { name } = req.query;

  const filtered = name
    ? users.filter(u => u.toLowerCase().includes(name.toLowerCase()))
    : users;

  res.json(filtered);
});

// Start the server
app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});