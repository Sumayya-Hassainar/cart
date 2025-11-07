// src/components/ProductGrid.jsx
import React from "react";

export default function ProductGrid({ products, onAdd }) {
  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4">Products</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
        {products.map((p) => (
          <div
            key={p.id}
            className="bg-white shadow-md rounded-xl overflow-hidden hover:shadow-lg transition"
          >
            <img
              src={p.image}
              alt={p.name}
              className="w-full h-40 object-contain p-4"
            />
            <div className="p-3 text-center">
              <p className="font-semibold text-sm truncate">{p.name}</p>
              <p className="text-blue-700 font-bold">${p.price}</p>
              <button
                onClick={() => onAdd(p.id)}
                className="mt-2 bg-blue-600 text-white text-sm px-4 py-1 rounded hover:bg-blue-700"
              >
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
