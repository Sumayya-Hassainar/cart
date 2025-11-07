// seed.js
const db = require("./db");

const products = [
  { id: 1, name: "Floral Summer Dress", price: 29.99, image: "https://fakestoreapi.com/img/71-3HjGNDUL._AC_SY879_.jpg" },
  { id: 2, name: "Elegant Evening Dress", price: 49.99, image: "https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_.jpg" },
  { id: 3, name: "Casual Day Dress", price: 35.0, image: "https://fakestoreapi.com/img/71HblAHs5xL._AC_UY879_-2.jpg" },
  { id: 4, name: "Summer Maxi Dress", price: 39.99, image: "https://fakestoreapi.com/img/61pHAEJ4NML._AC_UX679_.jpg" },
  { id: 5, name: "Sleeveless Party Dress", price: 44.5, image: "https://fakestoreapi.com/img/71-7pS3AgML._AC_UY879_.jpg" },
];

const insert = db.db.prepare("INSERT OR REPLACE INTO products (id, name, price, image) VALUES (?, ?, ?, ?)");

const insertMany = db.db.transaction((items) => {
  for (const p of items) {
    insert.run(p.id, p.name, p.price, p.image);
  }
});

insertMany(products);
console.log("✅ 5 Dress products added to database!");
