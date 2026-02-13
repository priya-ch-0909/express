const express = require("express");
const path = require("path");   // ✅ NEW: required for views path
const app = express();

app.use(express.urlencoded({ extended: true })); // parse form data

// ✅ NEW: set up EJS view engine
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Root route
app.get("/", (req, res) => {
  res.send("Welcome to my Express app!");
});

// ✅ NEW: Show the contact form (renders views/contact.ejs)
app.get("/contact", (req, res) => {
  res.render("contact");
});

// Handle form submission
app.post("/contact", (req, res) => {
  const { name, email, message } = req.body;
  console.log("Contact form submitted:", name, email, message);
  res.send("Thank you for contacting us!");
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});