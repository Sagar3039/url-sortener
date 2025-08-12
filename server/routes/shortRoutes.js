import express from "express";
import Url from "../models/Url.js";
import { nanoid } from "nanoid";

const router = express.Router();

// Create short URL
router.post("/api/shorten", async (req, res) => {
  const { longUrl } = req.body;
  if (!longUrl) return res.status(400).json({ error: "Long URL is required" });

  const shortCode = nanoid(6);
  const newUrl = new Url({ original_url: longUrl, short_code: shortCode });
  await newUrl.save();

  res.json({ shortUrl: `${process.env.BASE_URL}/${shortCode}` });
});

// Redirect short URL
router.get("/:shortcode", async (req, res) => {
  const { shortcode } = req.params;
  const urlDoc = await Url.findOne({ short_code: shortcode });

  if (!urlDoc) return res.status(404).send("URL not found");

  urlDoc.clicks += 1;
  await urlDoc.save();

  res.redirect(urlDoc.original_url);
});

// Admin List
router.get("/api/admin", async (req, res) => {
  const urls = await Url.find().sort({ createdAt: -1 });
  res.json(urls);
});

export default router;
