# Vibe Commerce Backend

## Overview
Simple Express + SQLite backend for a mock e-commerce cart.

### Routes
| Method | Endpoint | Description |
|--------|-----------|-------------|
| GET | /api/products | Get all products |
| POST | /api/cart | Add item to cart |
| DELETE | /api/cart/:id | Remove from cart |
| GET | /api/cart | View cart and total |
| POST | /api/checkout | Mock checkout (returns receipt) |

### Setup
```bash
cd backend
npm install
npm run seed
npm start
