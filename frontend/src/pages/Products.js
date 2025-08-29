import { useEffect, useState } from "react";
import axios from "axios";

export default function Products({ userId }) {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:8080/api/products")
      .then(res => setProducts(res.data))
      .catch(err => console.error(err));
  }, []);

  const addToCart = (productId) => {
    axios.post(`http://localhost:8080/api/cart/add?userId=${userId}&productId=${productId}&quantity=1`)
      .then(() => alert("Added to cart"))
      .catch(err => console.error(err));
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Products</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {products.map(product => (
          <div key={product.id} className="border p-4 rounded shadow flex flex-col items-center">
            <h2 className="text-lg font-bold">{product.name}</h2>
            <p className="text-gray-600">{product.description}</p>
            <p className="text-green-600 font-bold mt-2">₹{product.price}</p>
            <button
              onClick={() => addToCart(product.id)}
              className="bg-blue-600 text-white px-4 py-2 rounded mt-3"
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
