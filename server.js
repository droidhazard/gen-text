// server.js
const express = require("express");
const { createCanvas } = require("canvas");

const app = express();
app.use(express.json());

function getRandomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function getRandomColor() {
  const r = getRandomInt(0, 255);
  const g = getRandomInt(0, 255);
  const b = getRandomInt(0, 255);
  return `rgb(${r},${g},${b})`;
}

function generateRandomStyledText(text) {
  const width = 400;
  const height = 200;
  const canvas = createCanvas(width, height);
  const ctx = canvas.getContext("2d");

  // Background
  ctx.fillStyle = getRandomColor();
  ctx.fillRect(0, 0, width, height);

  // Random font style
  const fonts = ["serif", "sans-serif", "monospace", "cursive", "fantasy"];
  const fontSize = getRandomInt(20, 60);
  ctx.font = `${fontSize}px ${fonts[getRandomInt(0, fonts.length - 1)]}`;

  // Random text color
  ctx.fillStyle = getRandomColor();

  // Positioning
  const x = getRandomInt(20, width - 200);
  const y = getRandomInt(50, height - 20);

  ctx.fillText(text, x, y);

  return canvas;
}

app.post("/generate-text", (req, res) => {
  const { text } = req.body;

  if (!text) {
    return res.status(400).json({ error: "Missing 'text' in request body" });
  }

  const canvas = generateRandomStyledText(text);

  res.setHeader("Content-Type", "image/png");
  canvas.createPNGStream().pipe(res);
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
