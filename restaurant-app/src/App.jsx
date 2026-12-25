
import React, { useMemo, useState } from "react";

const products = [
  { id: 1, name: "Classic Burger", category: "Burgers", price: 12.99, emoji: "🍔", description: "Beef patty, cheese, lettuce and special sauce.", rating: 4.9 },
  { id: 2, name: "Double Cheeseburger", category: "Burgers", price: 15.99, emoji: "🍔", description: "Double beef, cheddar and caramelized onions.", rating: 4.8 },
  { id: 3, name: "Pepperoni Pizza", category: "Pizza", price: 16.99, emoji: "🍕", description: "Mozzarella, pepperoni and tomato sauce.", rating: 4.9 },
  { id: 4, name: "Margherita Pizza", category: "Pizza", price: 14.99, emoji: "🍕", description: "Fresh mozzarella, basil and tomato.", rating: 4.7 },
  { id: 5, name: "Creamy Pasta", category: "Pasta", price: 13.99, emoji: "🍝", description: "Creamy Alfredo sauce with parmesan.", rating: 4.8 },
  { id: 6, name: "Italian Spaghetti", category: "Pasta", price: 12.50, emoji: "🍝", description: "Traditional Italian tomato sauce.", rating: 4.6 },
  { id: 7, name: "Fresh Lemonade", category: "Drinks", price: 4.50, emoji: "🍋", description: "Freshly squeezed lemon juice.", rating: 4.8 },
  { id: 8, name: "Iced Coffee", category: "Drinks", price: 5.50, emoji: "☕", description: "Cold brewed coffee with milk.", rating: 4.7 },
  { id: 9, name: "Chocolate Cake", category: "Desserts", price: 7.99, emoji: "🍰", description: "Rich chocolate cake with cream.", rating: 4.9 },
  { id: 10, name: "Strawberry Ice Cream", category: "Desserts", price: 6.50, emoji: "🍨", description: "Homemade strawberry ice cream.", rating: 4.8 }
];

const categories = ["All", "Burgers", "Pizza", "Pasta", "Drinks", "Desserts"];

function App() {
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState([]);
  const [showCheckout, setShowCheckout] = useState(false);
  const [customer, setCustomer] = useState("");
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");
  const [orderPlaced, setOrderPlaced] = useState(false);

  const filteredProducts = useMemo(() => {
    return products.filter(product =>
      (category === "All" || product.category === category) &&
      product.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [category, search]);

  const addToCart = (product) => {
    setCart(previous => {
      const existing = previous.find(item => item.id === product.id);

      if (existing) {
        return previous.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...previous, { ...product, quantity: 1 }];
    });
  };

  const updateQuantity = (id, amount) => {
    setCart(previous =>
      previous
        .map(item =>
          item.id === id
            ? { ...item, quantity: item.quantity + amount }
            : item
        )
        .filter(item => item.quantity > 0)
    );
  };

  const removeItem = (id) => {
    setCart(previous => previous.filter(item => item.id !== id));
  };

  const subtotal = cart.reduce(
    (total, item) => total + item.price * item.quantity, 0
  );

  const delivery = cart.length ? 3.00 : 0;
  const total = subtotal + delivery;
  const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const placeOrder = (e) => {
    e.preventDefault();
    if (!cart.length) return;

    setOrderPlaced(true);
    setCart([]);
    setShowCheckout(false);
  };

  return (
    <div className="app">
      <header className="navbar">
        <a className="logo" href="#">
          <span>🍽️</span> Crave<span className="orange">.</span>
        </a>

        <nav>
          <a href="#home">Home</a>
          <a href="#menu">Menu</a>
          <a href="#about">About</a>
        </nav>

        <a href="#cart" className="cart-button">
          🛒 Cart <span>{itemCount}</span>
        </a>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-content">
            <span className="eyebrow">FRESH FOOD · FAST DELIVERY</span>
            <h1>Good food.<br />Good mood.</h1>
            <p>
              Delicious meals made with fresh ingredients,
              delivered straight to your door.
            </p>
            <a href="#menu" className="primary-button">Explore Menu →</a>
          </div>

          <div className="hero-image">
            <div className="hero-food">🍔</div>
            <div className="floating-label">⭐ 4.9 / 5.0</div>
          </div>
        </section>

        <section className="menu-section" id="menu">
          <div className="section-heading">
            <div>
              <span className="eyebrow">OUR MENU</span>
              <h2>Explore our menu</h2>
              <p>Choose your favorite food and enjoy!</p>
            </div>

            <input
              className="search"
              placeholder="🔍 Search food..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>

          <div className="categories">
            {categories.map(item => (
              <button
                key={item}
                className={category === item ? "category active" : "category"}
                onClick={() => setCategory(item)}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="product-grid">
            {filteredProducts.map(product => (
              <article className="product-card" key={product.id}>
                <div className="product-image">
                  <span>{product.emoji}</span>
                  <span className="rating">⭐ {product.rating}</span>
                </div>

                <div className="product-info">
                  <span className="product-category">{product.category}</span>
                  <h3>{product.name}</h3>
                  <p>{product.description}</p>

                  <div className="product-footer">
                    <strong>${product.price.toFixed(2)}</strong>
                    <button onClick={() => addToCart(product)}>
                      + Add
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <p className="empty-message">No food items found.</p>
          )}
        </section>

        <section className="cart-section" id="cart">
          <div className="cart-heading">
            <div>
              <span className="eyebrow">YOUR SELECTION</span>
              <h2>Shopping cart 🛒</h2>
            </div>
            <span>{itemCount} items</span>
          </div>

          {cart.length === 0 ? (
            <div className="empty-cart">
              <span>🛍️</span>
              <h3>Your cart is empty</h3>
              <p>Add some delicious food from our menu!</p>
              <a href="#menu" className="primary-button">Browse Menu</a>
            </div>
          ) : (
            <div className="cart-layout">
              <div className="cart-items">
                {cart.map(item => (
                  <div className="cart-item" key={item.id}>
                    <div className="cart-emoji">{item.emoji}</div>

                    <div className="cart-product">
                      <h3>{item.name}</h3>
                      <p>${item.price.toFixed(2)} each</p>
                    </div>

                    <div className="quantity">
                      <button onClick={() => updateQuantity(item.id, -1)}>−</button>
                      <span>{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.id, 1)}>+</button>
                    </div>

                    <strong>${(item.price * item.quantity).toFixed(2)}</strong>

                    <button className="remove" onClick={() => removeItem(item.id)}>
                      ✕
                    </button>
                  </div>
                ))}
              </div>

              <div className="order-summary">
                <h3>Order Summary</h3>
                <div><span>Subtotal</span><strong>${subtotal.toFixed(2)}</strong></div>
                <div><span>Delivery fee</span><strong>${delivery.toFixed(2)}</strong></div>
                <hr />
                <div className="total"><span>Total</span><strong>${total.toFixed(2)}</strong></div>

                <button
                  className="primary-button checkout-button"
                  onClick={() => setShowCheckout(true)}
                >
                  Proceed to Checkout →
                </button>
              </div>
            </div>
          )}
        </section>

        <section className="about" id="about">
          <span>🍴</span>
          <h2>Made with love, served with flavor.</h2>
          <p>Fresh ingredients. Amazing taste. Every single day.</p>
        </section>
      </main>

      <footer>
        <a className="logo" href="#">Crave<span className="orange">.</span></a>
        <p>© 2026 Crave Restaurant. All rights reserved.</p>
      </footer>

      {showCheckout && (
        <div className="modal-overlay">
          <form className="checkout-modal" onSubmit={placeOrder}>
            <button
              type="button"
              className="modal-close"
              onClick={() => setShowCheckout(false)}
            >✕</button>

            <span className="eyebrow">ALMOST THERE!</span>
            <h2>Complete your order</h2>
            <p className="modal-total">Total: ${total.toFixed(2)}</p>

            <label>Full name</label>
            <input
              required
              value={customer}
              onChange={e => setCustomer(e.target.value)}
              placeholder="Enter your name"
            />

            <label>Phone number</label>
            <input
              required
              value={phone}
              onChange={e => setPhone(e.target.value)}
              placeholder="Enter phone number"
            />

            <label>Delivery address</label>
            <textarea
              required
              value={address}
              onChange={e => setAddress(e.target.value)}
              placeholder="Enter your delivery address"
            />

            <button className="primary-button checkout-button" type="submit">
              Place Order · ${total.toFixed(2)}
            </button>
          </form>
        </div>
      )}

      {orderPlaced && (
        <div className="modal-overlay">
          <div className="success-modal">
            <span>🎉</span>
            <h2>Order placed successfully!</h2>
            <p>Thank you, {customer}! Your demo order has been received.</p>
            <p>We will contact you at {phone}.</p>
            <button
              className="primary-button"
              onClick={() => setOrderPlaced(false)}
            >
              Continue Shopping
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
