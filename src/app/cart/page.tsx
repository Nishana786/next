'use client';

import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../redux/store';
import {
  incrementQuantity,
  decrementQuantity,
  removeFromCart,
} from '../redux/Slice/cartSlice';

export default function CartPage() {
  const cartItems = useSelector((state: RootState) => state.cart.items);
  const dispatch = useDispatch();

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">🛒 Your Cart</h1>
      {cartItems.length === 0 ? (
        <p className="text-gray-500">Cart is empty</p>
      ) : (
        cartItems.map((item) => (
          <div
            key={item.id}
            className="border p-4 mb-4 rounded shadow flex justify-between items-center"
          >
            <div className="flex-1 pr-4">
              <h2 className="text-lg font-semibold">{item.title}</h2>
              <p className="text-sm text-gray-600">Price: ₹{item.price}</p>
              <p className="text-sm">Quantity: {item.quantity}</p>
              <p className="text-green-700 font-bold">
                Total: ₹{item.price * item.quantity}
              </p>

              <div className="flex gap-2 mt-2">
                <button
                  onClick={() => dispatch(decrementQuantity(item.id))}
                  className="px-3 py-1 bg-red-500 text-white rounded"
                >
                  −
                </button>
                <button
                  onClick={() => dispatch(incrementQuantity(item.id))}
                  className="px-3 py-1 bg-green-600 text-white rounded"
                >
                  +
                </button>
                <button
                  onClick={() => dispatch(removeFromCart(item.id))}
                  className="ml-2 text-red-600 underline text-sm"
                >
                  Remove
                </button>
              </div>
            </div>

            <img
              src={item.image || item.image?.[0] || '/fallback.jpg'}
              alt={item.title}
              className="w-24 h-24 object-contain border rounded"
            />
          </div>
        ))
      )}
    </div>
  );
}
