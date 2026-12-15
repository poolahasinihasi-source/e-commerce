
import React, { useState } from "react";
import "./App.css";

function App() {
  const products = [
    {
      id: 1,
      name: "Laptop",
      price: 45000,
      category: "Electronics",
      image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400"
    },
    {
      id: 2,
      name: "Headphones",
      price: 1500,
      category: "Electronics",
      image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400"
    },
    {
      id: 3,
      name: "Smart Watch",
      price: 2500,
      category: "Accessories",
      image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400"
    },
    {
      id: 4,
      name: "Shoes",
      price: 2000,
      category: "Fashion",
      image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400"
    },
    {
      id: 5,
      name: "Backpack",
      price: 1200,
      category: "Accessories",
      image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400"
    },
    {
      id: 6,
      name: "Camera",
      price: 30000,
      category: "Electronics",
      image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=400"
    }
  ];

  const [cart, setCart] = useState([]);
  const [search, setSearch] = useState("");

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  const removeFromCart = (index) => {
    setCart(cart.filter((item, i) => i !== index));
  };

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="app">

      <header className="navbar">
        <h1>ShopEasy</h1>

        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <h3>🛒 Cart ({cart.length})</h3>
      </header>

      <section className="banner">
        <h1>Welcome to ShopEasy</h1>
        <p>Find your favourite products at the best prices!</p>
      </section>

      <h2 className="heading">Our Products</h2>

      <div className="product-container">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <div className="product-card" key={product.id}>
              <img src={product.image} alt={product.name} />

              <h3>{product.name}</h3>
              <p>{product.category}</p>
              <h4>₹{product.price}</h4>

              <button onClick={() => addToCart(product)}>
                Add to Cart
              </button>
            </div>
          ))
        ) : (
          <p>No products found.</p>
        )}
      </div>

      <section className="cart-section">
        <h2>Shopping Cart</h2>

        {cart.length === 0 ? (
          <p>Your cart is empty.</p>
        ) : (
          cart.map((item, index) => (
            <div className="cart-item" key={index}>
              <span>{item.name} - ₹{item.price}</span>
              <button onClick={() => removeFromCart(index)}>
                Remove
              </button>
            </div>
          ))
        )}

        <h3>Total Amount: ₹{total}</h3>
      </section>

      <footer>
        <p>© 2026 ShopEasy. All Rights Reserved.</p>
      </footer>

    </div>
  );
}

export default App;
