
import React, { useState, useEffect, useMemo } from "react";
import "./App.css";

const initialProducts = [
  {
    id: 1,
    name: "Premium Wireless Headphones",
    category: "Electronics",
    price: 129.99,
    oldPrice: 159.99,
    rating: 4.8,
    reviews: 245,
    badge: "BEST SELLER",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=700",
    description: "Experience immersive sound with premium wireless headphones featuring noise cancellation, comfortable ear cushions, and long-lasting battery life.",
    stock: 15
  },
  {
    id: 2,
    name: "Minimalist Wrist Watch",
    category: "Accessories",
    price: 89.99,
    oldPrice: 119.99,
    rating: 4.6,
    reviews: 128,
    badge: "SALE",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=700",
    description: "A sophisticated minimalist wristwatch designed for everyday elegance. Features a premium strap and durable construction.",
    stock: 22
  },
  {
    id: 3,
    name: "Classic Running Sneakers",
    category: "Fashion",
    price: 74.99,
    oldPrice: 0,
    rating: 4.7,
    reviews: 189,
    badge: "NEW",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700",
    description: "Lightweight and comfortable sneakers designed for everyday activities, running, and casual outfits.",
    stock: 30
  },
  {
    id: 4,
    name: "Modern Desk Lamp",
    category: "Home",
    price: 49.99,
    oldPrice: 64.99,
    rating: 4.5,
    reviews: 92,
    badge: "SALE",
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=700",
    description: "Bring style and functionality to your workspace with this elegant modern desk lamp.",
    stock: 18
  },
  {
    id: 5,
    name: "Premium Camera",
    category: "Electronics",
    price: 599.99,
    oldPrice: 699.99,
    rating: 4.9,
    reviews: 315,
    badge: "POPULAR",
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=700",
    description: "Capture beautiful photographs with this premium digital camera, featuring excellent image quality and versatile shooting options.",
    stock: 8
  },
  {
    id: 6,
    name: "Leather Backpack",
    category: "Accessories",
    price: 109.99,
    oldPrice: 0,
    rating: 4.6,
    reviews: 143,
    badge: "",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=700",
    description: "A stylish everyday backpack with a spacious interior, durable materials, and a comfortable carrying design.",
    stock: 12
  },
  {
    id: 7,
    name: "Modern Lounge Chair",
    category: "Home",
    price: 249.99,
    oldPrice: 299.99,
    rating: 4.7,
    reviews: 76,
    badge: "SALE",
    image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=700",
    description: "Upgrade your living space with a contemporary lounge chair designed for comfort and modern interiors.",
    stock: 5
  },
  {
    id: 8,
    name: "Smart Fitness Watch",
    category: "Electronics",
    price: 179.99,
    oldPrice: 219.99,
    rating: 4.8,
    reviews: 267,
    badge: "BEST SELLER",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=700",
    description: "Track your activity, monitor your daily goals, and stay connected with this stylish smart wearable.",
    stock: 20
  },
  {
    id: 9,
    name: "Designer Sunglasses",
    category: "Fashion",
    price: 59.99,
    oldPrice: 79.99,
    rating: 4.4,
    reviews: 84,
    badge: "SALE",
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=700",
    description: "Complete your look with stylish sunglasses featuring a contemporary frame and everyday comfort.",
    stock: 25
  },
  {
    id: 10,
    name: "Ceramic Coffee Set",
    category: "Home",
    price: 39.99,
    oldPrice: 0,
    rating: 4.5,
    reviews: 63,
    badge: "NEW",
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=700",
    description: "Enjoy your favorite coffee with this elegant ceramic coffee set, perfect for everyday use.",
    stock: 40
  },
  {
    id: 11,
    name: "Portable Bluetooth Speaker",
    category: "Electronics",
    price: 69.99,
    oldPrice: 89.99,
    rating: 4.6,
    reviews: 156,
    badge: "SALE",
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=700",
    description: "Enjoy powerful sound wherever you go with a compact portable Bluetooth speaker.",
    stock: 17
  },
  {
    id: 12,
    name: "Casual Leather Shoes",
    category: "Fashion",
    price: 94.99,
    oldPrice: 0,
    rating: 4.7,
    reviews: 111,
    badge: "",
    image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=700",
    description: "Classic casual shoes combining comfort, durability, and timeless everyday style.",
    stock: 14
  }
];

const categories = [
  "All Categories",
  "Electronics",
  "Fashion",
  "Home",
  "Accessories"
];

const money = amount =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD"
  }).format(amount);

function readStorage(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

function App() {
  const [products] = useState(initialProducts);

  const [favorites, setFavorites] = useState(() =>
    readStorage("gallery-favorites", [])
  );

  const [cart, setCart] = useState(() =>
    readStorage("gallery-cart", [])
  );

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All Categories");
  const [sort, setSort] = useState("featured");
  const [view, setView] = useState("grid");
  const [activePage, setActivePage] = useState("shop");

  const [priceRange, setPriceRange] = useState(700);
  const [minRating, setMinRating] = useState(0);

  const [selectedProduct, setSelectedProduct] = useState(null);
  const [showCart, setShowCart] = useState(false);

  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    localStorage.setItem("gallery-favorites", JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem("gallery-cart", JSON.stringify(cart));
  }, [cart]);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const cartTotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (activePage === "favorites") {
      result = result.filter(p => favorites.includes(p.id));
    }

    if (category !== "All Categories") {
      result = result.filter(p => p.category === category);
    }

    if (search.trim()) {
      result = result.filter(p =>
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.category.toLowerCase().includes(search.toLowerCase())
      );
    }

    result = result.filter(p =>
      p.price <= priceRange && p.rating >= minRating
    );

    if (sort === "price-low") {
      result.sort((a, b) => a.price - b.price);
    } else if (sort === "price-high") {
      result.sort((a, b) => b.price - a.price);
    } else if (sort === "rating") {
      result.sort((a, b) => b.rating - a.rating);
    } else if (sort === "name") {
      result.sort((a, b) => a.name.localeCompare(b.name));
    }

    return result;
  }, [products, favorites, activePage, category, search, priceRange, minRating, sort]);

  function toggleFavorite(id) {
    setFavorites(prev =>
      prev.includes(id)
        ? prev.filter(item => item !== id)
        : [...prev, id]
    );
  }

  function addToCart(product, amount = 1) {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);

      if (existing) {
        return prev.map(item =>
          item.id === product.id
            ? {
                ...item,
                quantity: Math.min(item.quantity + amount, product.stock)
              }
            : item
        );
      }

      return [
        ...prev,
        { ...product, quantity: Math.min(amount, product.stock) }
      ];
    });

    setSelectedProduct(null);
    setShowCart(true);
  }

  function updateQuantity(id, amount) {
    setCart(prev =>
      prev.map(item =>
        item.id === id
          ? {
              ...item,
              quantity: Math.min(
                Math.max(1, item.quantity + amount),
                item.stock
              )
            }
          : item
      )
    );
  }

  function removeFromCart(id) {
    setCart(prev => prev.filter(item => item.id !== id));
  }

  function openProduct(product) {
    setSelectedProduct(product);
    setQuantity(1);
  }

  function resetFilters() {
    setSearch("");
    setCategory("All Categories");
    setSort("featured");
    setPriceRange(700);
    setMinRating(0);
  }

  return (
    <div className="store">

      {/* Navigation */}
      <header className="navbar">
        <div className="nav-inner">
          <button className="logo" onClick={() => setActivePage("shop")}>
            <span className="logo-icon">S</span>
            <span>SHOP<span className="logo-accent">ORA</span></span>
          </button>

          <div className="nav-links">
            <button
              className={activePage === "shop" ? "nav-active" : ""}
              onClick={() => setActivePage("shop")}
            >
              Shop
            </button>

            <button
              className={activePage === "favorites" ? "nav-active" : ""}
              onClick={() => setActivePage("favorites")}
            >
              Favorites
            </button>
          </div>

          <div className="nav-actions">
            <button
              className="cart-button"
              onClick={() => setShowCart(true)}
              aria-label="Open shopping cart"
            >
              ♧ <span>Cart</span>
              <b>{cartCount}</b>
            </button>
          </div>
        </div>
      </header>

      <main>

        {/* Hero */}
        {activePage === "shop" && (
          <section className="hero">
            <div className="hero-content">
              <span className="hero-label">DISCOVER YOUR STYLE</span>
              <h1>Find products<br />you'll <span>love.</span></h1>
              <p>
                Discover thoughtfully selected products
                for your lifestyle, home, and everyday needs.
              </p>
              <button
                className="hero-button"
                onClick={() =>
                  document.getElementById("products").scrollIntoView({
                    behavior: "smooth"
                  })
                }
              >
                Explore Collection →
              </button>
            </div>

            <div className="hero-image">
              <img
                src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1100"
                alt="Modern retail store"
              />
              <div className="hero-image-label">
                <span>CURATED COLLECTION</span>
                <strong>Style meets quality.</strong>
              </div>
            </div>
          </section>
        )}

        {/* Benefits */}
        {activePage === "shop" && (
          <section className="benefits">
            <div><span>♧</span><div><strong>Free Shipping</strong><small>On orders over $100</small></div></div>
            <div><span>↺</span><div><strong>Easy Returns</strong><small>30-day return policy</small></div></div>
            <div><span>◇</span><div><strong>Secure Payment</strong><small>Safe checkout experience</small></div></div>
            <div><span>♡</span><div><strong>Quality Products</strong><small>Carefully selected items</small></div></div>
          </section>
        )}

        {/* Products */}
        <section className="products-section" id="products">

          <div className="section-heading">
            <div>
              <span className="section-label">OUR COLLECTION</span>
              <h2>{activePage === "favorites" ? "Your Favorites" : "Explore Products"}</h2>
              <p>
                {filteredProducts.length} products available
              </p>
            </div>
          </div>

          <div className="shop-layout">

            {/* Filters sidebar */}
            <aside className="filters-sidebar">
              <div className="filter-heading">
                <h3>Filters</h3>
                <button onClick={resetFilters}>Reset</button>
              </div>

              <div className="filter-group">
                <h4>Categories</h4>
                {categories.map(item => (
                  <button
                    key={item}
                    className={`category-option ${category === item ? "selected" : ""}`}
                    onClick={() => setCategory(item)}
                  >
                    <span>{item}</span>
                    <i>
                      {item === "All Categories"
                        ? products.length
                        : products.filter(p => p.category === item).length}
                    </i>
                  </button>
                ))}
              </div>

              <div className="filter-group">
                <h4>Maximum Price</h4>
                <div className="price-value">{money(priceRange)}</div>
                <input
                  type="range"
                  min="0"
                  max="700"
                  step="10"
                  value={priceRange}
                  onChange={e => setPriceRange(Number(e.target.value))}
                />
                <div className="range-labels">
                  <span>$0</span>
                  <span>$700</span>
                </div>
              </div>

              <div className="filter-group">
                <h4>Minimum Rating</h4>
                {[0, 3, 4, 4.5].map(rating => (
                  <button
                    key={rating}
                    className={`rating-option ${minRating === rating ? "selected" : ""}`}
                    onClick={() => setMinRating(rating)}
                  >
                    {rating === 0 ? "All Ratings" : `★ ${rating}+`}
                  </button>
                ))}
              </div>
            </aside>

            {/* Gallery */}
            <div className="gallery-content">

              <div className="gallery-toolbar">
                <div className="search-field">
                  <span>⌕</span>
                  <input
                    type="search"
                    placeholder="Search products..."
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                  />
                </div>

                <div className="toolbar-right">
                  <select
                    value={sort}
                    onChange={e => setSort(e.target.value)}
                    aria-label="Sort products"
                  >
                    <option value="featured">Featured</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                    <option value="rating">Top Rated</option>
                    <option value="name">Name A-Z</option>
                  </select>

                  <div className="view-buttons">
                    <button
                      className={view === "grid" ? "active" : ""}
                      onClick={() => setView("grid")}
                      title="Grid view"
                    >▦</button>
                    <button
                      className={view === "list" ? "active" : ""}
                      onClick={() => setView("list")}
                      title="List view"
                    >☰</button>
                  </div>
                </div>
              </div>

              {filteredProducts.length > 0 ? (
                <div className={`product-grid ${view === "list" ? "list-view" : ""}`}>
                  {filteredProducts.map(product => (
                    <article className="product-card" key={product.id}>

                      <div
                        className="product-image"
                        onClick={() => openProduct(product)}
                      >
                        <img
                          src={product.image}
                          alt={product.name}
                          loading="lazy"
                          onError={e => {
                            e.currentTarget.style.opacity = "0";
                          }}
                        />

                        {product.badge && (
                          <span className={`product-badge ${product.badge === "SALE" ? "sale" : ""}`}>
                            {product.badge}
                          </span>
                        )}

                        <button
                          className={`heart-button ${favorites.includes(product.id) ? "liked" : ""}`}
                          onClick={e => {
                            e.stopPropagation();
                            toggleFavorite(product.id);
                          }}
                          aria-label="Toggle favorite"
                        >
                          {favorites.includes(product.id) ? "♥" : "♡"}
                        </button>

                        <button
                          className="quick-view"
                          onClick={e => {
                            e.stopPropagation();
                            openProduct(product);
                          }}
                        >
                          Quick View
                        </button>
                      </div>

                      <div className="product-info">
                        <span className="product-category">{product.category}</span>

                        <h3 onClick={() => openProduct(product)}>
                          {product.name}
                        </h3>

                        <div className="product-rating">
                          <span>★ {product.rating}</span>
                          <small>({product.reviews} reviews)</small>
                        </div>

                        <div className="product-bottom">
                          <div className="product-prices">
                            <strong>{money(product.price)}</strong>
                            {product.oldPrice > 0 && (
                              <del>{money(product.oldPrice)}</del>
                            )}
                          </div>

                          <button
                            className="add-cart-btn"
                            onClick={() => addToCart(product)}
                            disabled={product.stock === 0}
                          >
                            + Add
                          </button>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              ) : (
                <div className="no-products">
                  <span>⌕</span>
                  <h3>No products found</h3>
                  <p>Try changing your search or filters.</p>
                  <button onClick={resetFilters}>Clear Filters</button>
                </div>
              )}

            </div>
          </div>
        </section>
      </main>

      {/* Product Details Modal */}
      {selectedProduct && (
        <div
          className="overlay"
          onMouseDown={e => {
            if (e.target === e.currentTarget) setSelectedProduct(null);
          }}
        >
          <div className="product-modal">
            <button
              className="modal-close"
              onClick={() => setSelectedProduct(null)}
            >×</button>

            <div className="modal-product-image">
              <img src={selectedProduct.image} alt={selectedProduct.name} />
            </div>

            <div className="modal-product-info">
              <span className="product-category">
                {selectedProduct.category}
              </span>

              <h2>{selectedProduct.name}</h2>

              <div className="product-rating">
                <span>★ {selectedProduct.rating}</span>
                <small>({selectedProduct.reviews} reviews)</small>
              </div>

              <div className="modal-price">
                {money(selectedProduct.price)}
                {selectedProduct.oldPrice > 0 && (
                  <del>{money(selectedProduct.oldPrice)}</del>
                )}
              </div>

              <p>{selectedProduct.description}</p>

              <span className="stock-info">
                {selectedProduct.stock} items available
              </span>

              <div className="quantity-control">
                <button onClick={() => setQuantity(q => Math.max(1, q - 1))}>−</button>
                <span>{quantity}</span>
                <button
                  onClick={() => setQuantity(q =>
                    Math.min(selectedProduct.stock, q + 1)
                  )}
                >+</button>
              </div>

              <div className="modal-buttons">
                <button
                  className="primary-button"
                  onClick={() => addToCart(selectedProduct, quantity)}
                >
                  Add to Cart · {money(selectedProduct.price * quantity)}
                </button>

                <button
                  className="favorite-modal"
                  onClick={() => toggleFavorite(selectedProduct.id)}
                >
                  {favorites.includes(selectedProduct.id) ? "♥" : "♡"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Shopping Cart Drawer */}
      {showCart && (
        <div
          className="overlay cart-overlay"
          onMouseDown={e => {
            if (e.target === e.currentTarget) setShowCart(false);
          }}
        >
          <aside className="cart-drawer">
            <div className="cart-header">
              <div>
                <h2>Shopping Cart</h2>
                <p>{cartCount} items in your cart</p>
              </div>
              <button className="modal-close" onClick={() => setShowCart(false)}>×</button>
            </div>

            {cart.length > 0 ? (
              <>
                <div className="cart-items">
                  {cart.map(item => (
                    <div className="cart-item" key={item.id}>
                      <img src={item.image} alt={item.name} />

                      <div className="cart-item-info">
                        <h4>{item.name}</h4>
                        <strong>{money(item.price)}</strong>

                        <div className="cart-quantity">
                          <button onClick={() => updateQuantity(item.id, -1)}>−</button>
                          <span>{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.id, 1)}
                            disabled={item.quantity >= item.stock}
                          >+</button>
                        </div>
                      </div>

                      <button
                        className="remove-item"
                        onClick={() => removeFromCart(item.id)}
                        title="Remove item"
                      >×</button>
                    </div>
                  ))}
                </div>

                <div className="cart-footer">
                  <div className="cart-total">
                    <span>Subtotal</span>
                    <strong>{money(cartTotal)}</strong>
                  </div>

                  <p>Shipping and taxes calculated at checkout.</p>

                  <button
                    className="checkout-button"
                    onClick={() => alert("Demo checkout! Connect a payment provider to accept real payments.")}
                  >
                    Proceed to Checkout →
                  </button>

                  <button
                    className="continue-shopping"
                    onClick={() => setShowCart(false)}
                  >
                    Continue Shopping
                  </button>
                </div>
              </>
            ) : (
              <div className="empty-cart">
                <span>♧</span>
                <h3>Your cart is empty</h3>
                <p>Discover something you'll love.</p>
                <button
                  className="primary-button"
                  onClick={() => setShowCart(false)}
                >
                  Start Shopping
                </button>
              </div>
            )}
          </aside>
        </div>
      )}

      <footer className="footer">
        <p>© 2026 SHOPORA. All rights reserved.</p>
        <p>Designed for modern shopping.</p>
      </footer>

    </div>
  );
}

export default App;
