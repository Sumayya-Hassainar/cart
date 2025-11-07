// src/components/CartView.jsx
import React from "react";

export default function CartView({ cart, onCheckout, onRemove }) {
  return (
    <div className="bg-white shadow-md p-4 rounded-lg">
      <h2 className="text-xl font-semibold mb-3">Your Cart</h2>
      {cart.items.length === 0 ? (
        <p className="text-gray-600">Cart is empty</p>
      ) : (
        <div>
          {cart.items.map((item) => (
            <div
              key={item.id}
              className="flex justify-between items-center border-b py-2"
            >
              <div className="flex items-center gap-2">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-12 h-12 object-contain"
                />
                <div>
                  <p className="text-sm">{item.name}</p>
                  <p className="text-blue-700 font-bold">${item.price}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <p>Qty: {item.qty}</p>
                <button
                  onClick={() => onRemove(item.id)}
                  className="text-red-500 hover:underline text-sm"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
          <div className="mt-3 text-right font-bold">
            Total: ${cart.total.toFixed(2)}
          </div>
          <button
            onClick={onCheckout}
            className="mt-3 w-full bg-green-600 text-white py-2 rounded hover:bg-green-700"
          >
            Checkout
          </button>
        </div>
      )}
    </div>
  );
}
