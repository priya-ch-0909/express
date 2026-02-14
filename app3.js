const express = require("express");
const path = require("path");
const fs = require("fs");
const app = express();

app.use(express.urlencoded({ extended: true }));

// Configure EJS
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Serve static files
app.use(express.static(path.join(__dirname, "public")));

// --- Blog setup ---
let posts = [
  { id: 1, title: "First Post", content: "Hello world!" }
];

// List all posts
app.get("/blog", (req, res) => {
  res.render("blogList", { posts });
});

// View single post
app.get("/blog/:id", (req, res) => {
  const post = posts.find(p => p.id == req.params.id);
  if (post) {
    res.render("blogView", { post });
  } else {
    res.status(404).render("404");
  }
});

// Create new post
app.post("/blog", (req, res) => {
  const { title, content } = req.body;
  const newPost = { id: posts.length + 1, title, content };
  posts.push(newPost);
  res.redirect("/blog");
});

// --- Gallery route (from Exercise 5) ---
app.get("/gallery", (req, res) => {
  const dir = path.join(__dirname, "public/images");
  const images = fs.readdirSync(dir);
  res.render("gallery", { images });
});

// --- Custom 404 page ---
app.use((req, res) => {
  res.status(404).render("404");
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});