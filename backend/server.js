const express = require("express");
const cors = require("cors");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const axios = require("axios");
require("dotenv").config();

const app = express();

const PORT = process.env.PORT || 5000;
const JWT_SECRET = process.env.JWT_SECRET || "dev_secret_key";
const TMDB_API_KEY = process.env.TMDB_API_KEY;
const TMDB_BASE_URL = "https://api.themoviedb.org/3";

app.use(cors());
app.use(express.json());

// In-memory user store
let users = [];

// Generate JWT
function generateToken(user) {
  return jwt.sign(
    { id: user.id, email: user.email },
    JWT_SECRET,
    { expiresIn: "1h" }
  );
}

/* -------------- AUTH ROUTES -------------- */

// Signup
app.post("/api/auth/signup", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res
        .status(400)
        .json({ message: "Email and password are required" });
    }

    const existing = users.find((u) => u.email === email);
    if (existing) {
      return res.status(400).json({ message: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = {
      id: users.length + 1,
      email,
      password: hashedPassword,
    };

    users.push(newUser);

    return res.status(201).json({ message: "Signup successful" });
  } catch (err) {
    console.error("SIGNUP ERROR:", err);
    return res.status(500).json({ message: "Server error" });
  }
});

// Login
app.post("/api/auth/login", async (req, res) => {
  const { email, password } = req.body;

  const user = users.find((u) => u.email === email);
  if (!user)
    return res.status(401).json({ message: "Invalid email or password" });

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch)
    return res.status(401).json({ message: "Invalid email or password" });

  const token = generateToken(user);

  return res.json({
    message: "Login successful",
    token,
    user: { id: user.id, email: user.email },
  });
});

// Simple JWT middleware (used only if you want protected TMDB routes)
function authMiddleware(req, res, next) {
  const authHeader = req.headers["authorization"];
  if (!authHeader)
    return res.status(401).json({ message: "No token provided" });

  const token = authHeader.split(" ")[1];
  if (!token)
    return res.status(401).json({ message: "Invalid token format" });

  jwt.verify(token, JWT_SECRET, (err, decoded) => {
    if (err)
      return res.status(401).json({ message: "Token invalid or expired" });
    req.user = decoded;
    next();
  });
}

/* -------------- TMDB HELPERS -------------- */

async function tmdbGet(path, params = {}) {
  const url = `${TMDB_BASE_URL}${path}`;
  const response = await axios.get(url, {
    params: {
      api_key: TMDB_API_KEY,
      language: "en-US",
      ...params,
    },
  });
  return response.data;
}

/* -------------- TMDB ROUTES -------------- */

// You can add authMiddleware if you want them protected

app.get("/api/movies/trending", async (req, res) => {
  try {
    const data = await tmdbGet("/trending/movie/week");
    res.json(data);
  } catch (err) {
    console.error("Trending error:", err.message);
    res.status(500).json({ message: "Failed to fetch trending movies" });
  }
});

app.get("/api/movies/popular", async (req, res) => {
  try {
    const data = await tmdbGet("/movie/popular");
    res.json(data);
  } catch (err) {
    console.error("Popular error:", err.message);
    res.status(500).json({ message: "Failed to fetch popular movies" });
  }
});

app.get("/api/movies/top_rated", async (req, res) => {
  try {
    const data = await tmdbGet("/movie/top_rated");
    res.json(data);
  } catch (err) {
    console.error("Top rated error:", err.message);
    res.status(500).json({ message: "Failed to fetch top rated movies" });
  }
});

app.get("/api/genres", async (req, res) => {
  try {
    const data = await tmdbGet("/genre/movie/list");
    res.json(data);
  } catch (err) {
    console.error("Genres error:", err.message);
    res.status(500).json({ message: "Failed to fetch genres" });
  }
});

app.get("/api/genres/:genreId/movies", async (req, res) => {
  const { genreId } = req.params;
  try {
    const data = await tmdbGet("/discover/movie", {
      with_genres: genreId,
      sort_by: "popularity.desc",
    });
    res.json(data);
  } catch (err) {
    console.error("Genre movies error:", err.message);
    res.status(500).json({ message: "Failed to fetch movies by genre" });
  }
});

app.get("/api/movies/:id", async (req, res) => {
  try {
    const data = await tmdbGet(`/movie/${req.params.id}`, {
      append_to_response: "videos",
    });
    res.json(data);
  } catch (err) {
    console.error("Movie details error:", err.message);
    res.status(500).json({ message: "Failed to fetch movie details" });
  }
});

app.listen(PORT, () => {
  console.log(`Backend running at http://localhost:${PORT}`);
});
