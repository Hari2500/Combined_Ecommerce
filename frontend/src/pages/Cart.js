import { useEffect, useState } from "react";
import axios from "axios";

export default function Cart({ userId }) {
  const [cart, setCart] = useState(null);

  const fetchCart = () => {
    axios.get(`http://localhost:8080/api/cart/${userId}`)
      .then(res => setCart(res.data))
      .catch(err => console.error(err));
  };

  useEffect(() => { fetchCart(); }, [userId]);

  const removeItem = (productId) => {
    axios.delete(`http://localhost:8080/api/cart/${userId}/remove/${productId}`)
      .then(() => fetchCart())
      .catch(err => console.error(err));
  };

  const clearCart = () => {
    axios.delete(`http://localhost:8080/api/cart/${userId}/clear`)
      .then(() => fetchCart())
      .catch(err => console.error(err));
  };

  if (!cart) return <p className="p-6">Loading cart...</p>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Your Cart</h1>
      {cart.items.length === 0 ? (
        <p>No items in cart.</p>
      ) : (
        <div>
          {cart.items.map(item => (
            <div key={item.id} className="flex justify-between items-center border p-2 mb-2 rounded">
              <span>{item.product.name} (x{item.quantity})</span>
              <button onClick={() => removeItem(item.product.id)}
                      className="bg-red-600 text-white px-2 py-1 rounded">
                Remove
              </button>
            </div>
          ))}
          <button onClick={clearCart} className="bg-gray-700 text-white px-4 py-2 rounded mt-2">
            Clear Cart
          </button>
        </div>
      )}
    </div>
  );
}
