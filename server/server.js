// server.js
const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const { all, get, run } = require("./db");

const app = express();
app.use(cors());
app.use(bodyParser.json());

// GET /api/products
app.get("/api/products", async (req, res) => {
  try {
    const products = await all("SELECT * FROM products");
    res.json(products);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/cart { productId, qty }
app.post("/api/cart", async (req, res) => {
  try {
    const { productId, qty } = req.body;
    if (!productId || !qty) return res.status(400).json({ error: "productId and qty required" });

    const existing = await get("SELECT * FROM cart WHERE productId = ?", [productId]);
    if (existing) {
      const newQty = existing.qty + qty;
      await run("UPDATE cart SET qty = ? WHERE id = ?", [newQty, existing.id]);
      const updated = await get("SELECT * FROM cart WHERE id = ?", [existing.id]);
      return res.json(updated);
    }

    const result = await run("INSERT INTO cart (productId, qty) VALUES (?, ?)", [productId, qty]);
    const inserted = await get("SELECT * FROM cart WHERE id = ?", [result.lastInsertRowid]);
    res.json(inserted);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE /api/cart/:id
app.delete("/api/cart/:id", async (req, res) => {
  try {
    const { id } = req.params;
    await run("DELETE FROM cart WHERE id = ?", [id]);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/cart
app.get("/api/cart", async (req, res) => {
  try {
    const items = await all(
      `SELECT c.id, c.productId, c.qty, p.name, p.price, p.image
       FROM cart c JOIN products p ON c.productId = p.id`
    );
    const total = items.reduce((sum, item) => sum + item.price * item.qty, 0);
    res.json({ items, total });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/checkout
app.post("/api/checkout", async (req, res) => {
  try {
    const { cartItems, name, email } = req.body;
    if (!cartItems || !Array.isArray(cartItems))
      return res.status(400).json({ error: "cartItems required" });

    let total = 0;
    for (const item of cartItems) {
      const p = await get("SELECT * FROM products WHERE id = ?", [item.productId]);
      if (p) total += p.price * item.qty;
    }

    const receipt = {
      id: Date.now(),
      total,
      name: name || "",
      email: email || "",
      timestamp: new Date().toISOString(),
    };

    // Clear cart after checkout
    await run("DELETE FROM cart");
    res.json({ receipt });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`🚀 Backend running on port ${PORT}`));
