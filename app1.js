const express = require("express");
const path = require("path");
const app = express();

app.use(express.urlencoded({ extended: true }));

// ✅ Configure EJS
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
// ✅ Custom 404 page (must be last)
app.use((req, res) => {
  res.status(404).render("404"); // looks for views/404.ejs
});
app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
