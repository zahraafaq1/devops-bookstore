const express = require("express");
const sqlite3 = require("better-sqlite3");
const path = require("path");

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());

// 🔹 Connect SQLite Database
const db = new sqlite3("data/database.db");

// Create table if not exists
db.prepare(`
    CREATE TABLE IF NOT EXISTS books (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT,
        author TEXT
    )
`).run();

// 🔹 Serve frontend static files
app.use(express.static(path.join(__dirname, "frontend")));

// 🔹 Home route
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "frontend", "index.html"));
});

// 🔹 API: Get all books
app.get("/api/books", (req, res) => {
    const books = db.prepare("SELECT * FROM books").all();
    res.json(books);
});

// 🔹 API: Add a book
app.post("/api/books", (req, res) => {
    const { title, author } = req.body;

    const stmt = db.prepare(
        "INSERT INTO books (title, author) VALUES (?, ?)"
    );
    stmt.run(title, author);

    res.json({ message: "Book added successfully" });
});

// 🔹 Start server
app.listen(PORT, () => {
    console.log(`✅ Online Bookstore running on http://localhost:${PORT}`);
});
