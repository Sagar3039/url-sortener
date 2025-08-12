// server/server.js
import express from "express";
import cors from "cors";
import shortid from "shortid";

const app = express();
app.use(cors());
app.use(express.json());

const urlDatabase = {}; // In-memory storage

// Create short URL
app.post("/shorten", (req, res) => {
  const { originalUrl } = req.body;

  if (!originalUrl) {
    return res.status(400).json({ error: "Original URL is required" });
  }

  const code = shortid.generate();
  const shortUrl = `http://localhost:5000/${code}`;

  urlDatabase[code] = originalUrl;

  res.json({ shortUrl });
});

// Redirect to original URL
app.get("/:code", (req, res) => {
  const originalUrl = urlDatabase[req.params.code];
  if (originalUrl) {
    res.redirect(originalUrl);
  } else {
    res.status(404).json({ error: "URL not found" });
  }
});

app.listen(5000, () => console.log("Server running on port 5000"));
