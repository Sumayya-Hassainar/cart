// src/App.jsx
import React, { useEffect, useState } from "react";
import { fetchProducts, getCart, addToCart, removeFromCart } from "./api";
import ProductGrid from "./components/ProductGrid";
import CartView from "./components/CartView";
import CheckoutModal from "./components/CheckoutModel";
import "./App.css";

export default function App() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState({ items: [], total: 0 });
  const [showCheckout, setShowCheckout] = useState(false);
  const [loading, setLoading] = useState(true);

  // Load products
  useEffect(() => {
    fetchProducts()
      .then(setProducts)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  // Load cart
  const loadCart = () => {
    getCart()
      .then(setCart)
      .catch(console.error);
  };
  useEffect(() => loadCart(), []);

  const handleAddToCart = async (productId) => {
    await addToCart(productId, 1);
    loadCart();
  };

  const handleRemoveFromCart = async (cartId) => {
    await removeFromCart(cartId);
    loadCart();
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      <header className="bg-blue-600 text-white p-4 text-center shadow-md">
        <h1 className="text-2xl font-bold">🛍️ Vibe Commerce</h1>
      </header>

      <main className="flex-1 p-4">
        {loading ? (
          <p className="text-center text-gray-600">Loading products...</p>
        ) : (
          <ProductGrid products={products} onAdd={handleAddToCart} />
        )}

        <div className="mt-10">
          <CartView
            cart={cart}
            onCheckout={() => setShowCheckout(true)}
            onRemove={handleRemoveFromCart}
          />
        </div>
      </main>

      {showCheckout && (
        <CheckoutModal
          cart={cart}
          onClose={() => setShowCheckout(false)}
          onSuccess={() => {
            setShowCheckout(false);
            loadCart();
          }}
        />
      )}

      <footer className="bg-gray-800 text-gray-300 text-center py-2 text-sm">
        © {new Date().getFullYear()} Vibe Commerce | Built with ❤️ by Sumi
      </footer>
    </div>
  );
}
