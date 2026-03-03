import { useState } from "react";
import "./App.css";

function AdminDashboard() {
  const products = [
    {
      id: 1,
      name: "Laptop",
      price: 50000,
      image: "https://via.placeholder.com/150?text=Laptop",
    },
    {
      id: 2,
      name: "Headphones",
      price: 2000,
      image: "https://via.placeholder.com/150?text=Headphones",
    },
    {
      id: 3,
      name: "Smartphone",
      price: 30000,
      image: "https://via.placeholder.com/150?text=Phone",
    },
    {
      id: 4,
      name: "Keyboard",
      price: 1500,
      image: "https://via.placeholder.com/150?text=Keyboard",
    },
  ];

  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  const removeFromCart = (index) => {
    const newCart = [...cart];
    newCart.splice(index, 1);
    setCart(newCart);
  };

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="dashboard">
      <h1>🛒 Shopping Page</h1>

      {/* Products */}
      <div className="product-grid">
        {products.map((item) => (
          <div className="product-card" key={item.id}>
            <img src={item.image} alt={item.name} />
            <h3>{item.name}</h3>
            <p>₹{item.price}</p>
            <button onClick={() => addToCart(item)}>Add to Cart</button>
          </div>
        ))}
      </div>

      {/* Cart */}
      <h2>🧺 Cart</h2>
      {cart.length === 0 && <p>No items in cart</p>}

      {cart.map((item, index) => (
        <div key={index} className="cart-item">
          {item.name} - ₹{item.price}
          <button onClick={() => removeFromCart(index)}>Remove</button>
        </div>
      ))}

      <h3>Total: ₹{total}</h3>
    </div>
  );
}

export default AdminDashboard;