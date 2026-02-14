const express = require("express");
const path = require("path");
const fs = require("fs");
const app = express();

app.use(express.urlencoded({ extended: true }));

// Configure EJS
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// ✅ Serve static files (images, CSS, etc.)
app.use(express.static(path.join(__dirname, "public")));

// Gallery route
app.get("/gallery", (req, res) => {
  const dir = path.join(__dirname, "public/images");
  const images = fs.readdirSync(dir); // read all filenames in /images
  res.render("gallery", { images });
});

// Custom 404 page
app.use((req, res) => {
  res.status(404).render("404");
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});