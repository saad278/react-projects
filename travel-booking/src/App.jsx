
import React, { useEffect, useMemo, useState } from "react";

const destinations = [
  {
    id: 1,
    name: "Santorini",
    country: "Greece",
    category: "Beach",
    price: 850,
    rating: 4.9,
    duration: "5 days",
    image: "https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?w=900",
    description: "Discover whitewashed villages, blue-domed churches, beautiful sunsets, and the breathtaking Aegean Sea.",
    includes: ["Hotel accommodation", "Daily breakfast", "Airport transfer", "Guided island tour"]
  },
  {
    id: 2,
    name: "Bali",
    country: "Indonesia",
    category: "Adventure",
    price: 1100,
    rating: 4.8,
    duration: "7 days",
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=900",
    description: "Explore tropical beaches, lush rice terraces, ancient temples, and unforgettable island experiences.",
    includes: ["Hotel accommodation", "Breakfast", "Temple tour", "Airport transfer"]
  },
  {
    id: 3,
    name: "Swiss Alps",
    country: "Switzerland",
    category: "Mountain",
    price: 1450,
    rating: 4.9,
    duration: "6 days",
    image: "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=900",
    description: "Enjoy spectacular mountain scenery, peaceful lakes, scenic railways, and charming alpine villages.",
    includes: ["Mountain hotel", "Breakfast", "Rail pass", "Mountain excursion"]
  },
  {
    id: 4,
    name: "Dubai",
    country: "United Arab Emirates",
    category: "City",
    price: 720,
    rating: 4.7,
    duration: "4 days",
    image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=900",
    description: "Experience modern architecture, luxury shopping, desert adventures, and vibrant nightlife.",
    includes: ["City hotel", "Breakfast", "Desert safari", "Airport transfer"]
  },
  {
    id: 5,
    name: "Kyoto",
    country: "Japan",
    category: "Culture",
    price: 1250,
    rating: 4.8,
    duration: "6 days",
    image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=900",
    description: "Visit traditional temples, peaceful gardens, historic streets, and beautiful Japanese landscapes.",
    includes: ["Traditional hotel", "Breakfast", "Temple visits", "Local guide"]
  },
  {
    id: 6,
    name: "Maldives",
    country: "Maldives",
    category: "Beach",
    price: 1850,
    rating: 5.0,
    duration: "5 days",
    image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=900",
    description: "Relax in crystal-clear waters, enjoy white sandy beaches, and discover beautiful coral reefs.",
    includes: ["Beach resort", "Breakfast and dinner", "Boat transfer", "Snorkeling"]
  },
  {
    id: 7,
    name: "Paris",
    country: "France",
    category: "City",
    price: 990,
    rating: 4.8,
    duration: "5 days",
    image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=900",
    description: "Explore iconic landmarks, art museums, charming cafes, and romantic streets.",
    includes: ["Central hotel", "Breakfast", "City tour", "Museum pass"]
  },
  {
    id: 8,
    name: "Machu Picchu",
    country: "Peru",
    category: "Adventure",
    price: 1600,
    rating: 4.9,
    duration: "7 days",
    image: "https://images.unsplash.com/photo-1526392060635-9d6019884377?w=900",
    description: "Discover ancient Inca history and breathtaking mountain landscapes in the Andes.",
    includes: ["Hotel accommodation", "Breakfast", "Guided tour", "Train tickets"]
  }
];

const CATEGORIES = ["All", "Beach", "Adventure", "Mountain", "City", "Culture"];

const readStorage = (key, fallback) => {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
};

function App() {
  const [page, setPage] = useState("Home");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("popular");
  const [favorites, setFavorites] = useState(() =>
    readStorage("wander-favorites", [])
  );
  const [bookings, setBookings] = useState(() =>
    readStorage("wander-bookings", [])
  );
  const [selected, setSelected] = useState(null);
  const [bookingDestination, setBookingDestination] = useState(null);
  const [toast, setToast] = useState("");
  const [filtersOpen, setFiltersOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem("wander-favorites", JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem("wander-bookings", JSON.stringify(bookings));
  }, [bookings]);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(""), 2600);
    return () => clearTimeout(timer);
  }, [toast]);

  const filteredDestinations = useMemo(() => {
    let result = destinations.filter(destination => {
      const term = search.toLowerCase();
      const matchesSearch =
        destination.name.toLowerCase().includes(term) ||
        destination.country.toLowerCase().includes(term);

      const matchesCategory =
        category === "All" || destination.category === category;

      return matchesSearch && matchesCategory;
    });

    if (sort === "price-low") result.sort((a, b) => a.price - b.price);
    if (sort === "price-high") result.sort((a, b) => b.price - a.price);
    if (sort === "rating") result.sort((a, b) => b.rating - a.rating);

    return result;
  }, [search, category, sort]);

  const toggleFavorite = id => {
    setFavorites(prev => {
      const exists = prev.includes(id);
      setToast(exists ? "Removed from favorites." : "Added to favorites!");
      return exists ? prev.filter(item => item !== id) : [...prev, id];
    });
  };

  const openBooking = destination => {
    setSelected(null);
    setBookingDestination(destination);
  };

  const createBooking = data => {
    const booking = {
      ...data,
      id: Date.now(),
      destinationId: bookingDestination.id,
      destinationName: bookingDestination.name,
      country: bookingDestination.country,
      image: bookingDestination.image,
      status: "Confirmed",
      createdAt: new Date().toISOString()
    };

    setBookings(prev => [booking, ...prev]);
    setBookingDestination(null);
    setPage("My Bookings");
    setToast("Your booking has been saved successfully!");
  };

  const cancelBooking = id => {
    if (!window.confirm("Are you sure you want to cancel this booking?")) return;
    setBookings(prev => prev.map(booking =>
      booking.id === id ? { ...booking, status: "Cancelled" } : booking
    ));
    setToast("Booking cancelled.");
  };

  const goToExplore = () => {
    setPage("Explore");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="travel-app">
      <header className="navbar">
        <button className="logo" onClick={() => setPage("Home")}>
          <span className="logo-icon">✦</span>
          wander<span>.</span>
        </button>

        <nav className="nav-links">
          {["Home", "Explore", "My Bookings"].map(item => (
            <button
              key={item}
              className={page === item ? "nav-active" : ""}
              onClick={() => setPage(item)}
            >
              {item}
              {item === "My Bookings" && bookings.length > 0 && (
                <span className="nav-counter">{bookings.length}</span>
              )}
            </button>
          ))}
        </nav>

        <div className="nav-right">
          <button className="favorite-nav" onClick={() => setPage("Favorites")}>
            ♡ <span>Favorites</span>
            {favorites.length > 0 && <small>{favorites.length}</small>}
          </button>
          <button className="nav-cta" onClick={goToExplore}>Find a trip ↗</button>
        </div>
      </header>

      {page === "Home" && (
        <>
          <section className="hero">
            <div className="hero-content">
              <span className="hero-label"><span>✦</span> YOUR NEXT ADVENTURE STARTS HERE</span>
              <h1>Explore the world.<br /><em>Find your story.</em></h1>
              <p>Discover extraordinary places, create unforgettable memories, and find the perfect trip for your next adventure.</p>
              <div className="hero-actions">
                <button className="hero-button" onClick={goToExplore}>Explore destinations <span>↗</span></button>
                <div className="hero-rating"><strong>★★★★★</strong><span>Rated 4.9 by travelers</span></div>
              </div>
              <div className="hero-stats">
                <div><strong>120+</strong><span>Destinations</span></div>
                <div><strong>15k+</strong><span>Happy travelers</span></div>
                <div><strong>4.9/5</strong><span>Average rating</span></div>
              </div>
            </div>
            <div className="hero-visual">
              <img src="https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=1200" alt="Beautiful mountain lake destination" />
              <div className="hero-image-caption">
                <div><strong>Discover somewhere new</strong><span>Find your next escape</span></div>
                <span className="caption-arrow">↗</span>
              </div>
              <div className="floating-tag"><span>✦</span> Unforgettable experiences</div>
            </div>
          </section>

          <section className="quick-search">
            <div className="search-field">
              <span>⌕</span>
              <div><label>WHERE TO?</label><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search destinations..." /></div>
            </div>
            <div className="search-field">
              <span>⌖</span>
              <div><label>EXPERIENCE</label>
                <select value={category} onChange={e => setCategory(e.target.value)}>
                  {CATEGORIES.map(c => <option key={c}>{c}</option>)}
                </select>
              </div>
            </div>
            <button className="search-button" onClick={goToExplore}>Search trips ↗</button>
          </section>

          <section className="section destinations-section">
            <SectionHeading eyebrow="CURATED FOR YOU" title="Popular destinations" description="Handpicked places that make every journey extraordinary." action="Explore all destinations" onAction={goToExplore} />
            <DestinationGrid
              items={destinations.slice(0, 4)}
              favorites={favorites}
              onFavorite={toggleFavorite}
              onSelect={setSelected}
              onBook={openBooking}
            />
          </section>

          <section className="experience-banner">
            <div>
              <span className="hero-label">TRAVEL MORE. WORRY LESS.</span>
              <h2>Your journey deserves<br />to be extraordinary.</h2>
              <p>Find unique experiences and make memories that last a lifetime.</p>
              <button className="hero-button" onClick={goToExplore}>Start exploring ↗</button>
            </div>
            <div className="experience-symbol">✧</div>
          </section>
        </>
      )}

      {page === "Explore" && (
        <main className="page-container">
          <PageHeading eyebrow="FIND YOUR NEXT ESCAPE" title="Explore destinations" description="Discover amazing places and find the perfect trip for you." />
          <div className="explore-toolbar">
            <div className="explore-search">
              <span>⌕</span>
              <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search destinations or countries..." />
            </div>
            <button className="filter-toggle" onClick={() => setFiltersOpen(!filtersOpen)}>☷ Filters</button>
            <select className="sort-select" value={sort} onChange={e => setSort(e.target.value)}>
              <option value="popular">Most popular</option>
              <option value="price-low">Price: low to high</option>
              <option value="price-high">Price: high to low</option>
              <option value="rating">Highest rated</option>
            </select>
          </div>

          <div className={`category-filters ${filtersOpen ? "show" : ""}`}>
            {CATEGORIES.map(c => (
              <button key={c} className={category === c ? "category-active" : ""} onClick={() => setCategory(c)}>{c}</button>
            ))}
          </div>

          <div className="results-info"><span>{filteredDestinations.length} destinations found</span><span>Prices shown per person</span></div>

          <DestinationGrid
            items={filteredDestinations}
            favorites={favorites}
            onFavorite={toggleFavorite}
            onSelect={setSelected}
            onBook={openBooking}
          />
        </main>
      )}

      {page === "Favorites" && (
        <main className="page-container">
          <PageHeading eyebrow="YOUR WISHLIST" title="Saved destinations" description="All the places you've fallen in love with." />
          <DestinationGrid
            items={destinations.filter(d => favorites.includes(d.id))}
            favorites={favorites}
            onFavorite={toggleFavorite}
            onSelect={setSelected}
            onBook={openBooking}
          />
          {favorites.length === 0 && <EmptyState title="Your wishlist is empty" text="Save destinations you love and find them here." onClick={goToExplore} />}
        </main>
      )}

      {page === "My Bookings" && (
        <main className="page-container">
          <PageHeading eyebrow="YOUR TRAVEL PLANS" title="My bookings" description="Manage your upcoming adventures in one place." />
          <div className="booking-summary">
            <div><span>Total bookings</span><strong>{bookings.length}</strong></div>
            <div><span>Confirmed</span><strong>{bookings.filter(b => b.status === "Confirmed").length}</strong></div>
            <div><span>Cancelled</span><strong>{bookings.filter(b => b.status === "Cancelled").length}</strong></div>
          </div>
          {bookings.length ? (
            <div className="booking-list">
              {bookings.map(booking => (
                <article className="booking-card" key={booking.id}>
                  <img src={booking.image} alt={booking.destinationName} />
                  <div className="booking-info">
                    <span className="booking-country">{booking.country}</span>
                    <h3>{booking.destinationName}</h3>
                    <p>{booking.travelers} traveler(s) · {booking.startDate} to {booking.endDate}</p>
                    <span className={`booking-status ${booking.status.toLowerCase()}`}>{booking.status}</span>
                  </div>
                  <div className="booking-price">
                    <span>Total price</span>
                    <strong>${booking.total.toLocaleString()}</strong>
                    {booking.status === "Confirmed" && <button className="cancel-link" onClick={() => cancelBooking(booking.id)}>Cancel booking</button>}
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <EmptyState title="No bookings yet" text="Your next adventure is waiting for you." onClick={goToExplore} />
          )}
        </main>
      )}

      <footer className="footer">
        <button className="logo" onClick={() => setPage("Home")}><span className="logo-icon">✦</span>wander<span>.</span></button>
        <p>Explore more. Experience more. Remember more.</p>
        <span>© 2026 Wander Travel</span>
      </footer>

      {selected && (
        <DestinationModal
          destination={selected}
          favorite={favorites.includes(selected.id)}
          onFavorite={() => toggleFavorite(selected.id)}
          onClose={() => setSelected(null)}
          onBook={() => openBooking(selected)}
        />
      )}

      {bookingDestination && (
        <BookingModal
          destination={bookingDestination}
          onClose={() => setBookingDestination(null)}
          onSubmit={createBooking}
        />
      )}

      {toast && <div className="toast">✓ {toast}</div>}
    </div>
  );
}

function SectionHeading({ eyebrow, title, description, action, onAction }) {
  return (
    <div className="section-heading">
      <div><span className="eyebrow">{eyebrow}</span><h2>{title}</h2><p>{description}</p></div>
      {action && <button className="text-link" onClick={onAction}>{action} ↗</button>}
    </div>
  );
}

function PageHeading({ eyebrow, title, description }) {
  return <div className="page-heading"><span className="eyebrow">{eyebrow}</span><h1>{title}</h1><p>{description}</p></div>;
}

function DestinationGrid({ items, favorites, onFavorite, onSelect, onBook }) {
  if (!items.length) return <EmptyState title="No destinations found" text="Try another search or category." />;
  return (
    <div className="destination-grid">
      {items.map(destination => (
        <DestinationCard
          key={destination.id}
          destination={destination}
          favorite={favorites.includes(destination.id)}
          onFavorite={onFavorite}
          onSelect={onSelect}
          onBook={onBook}
        />
      ))}
    </div>
  );
}

function DestinationCard({ destination, favorite, onFavorite, onSelect, onBook }) {
  return (
    <article className="destination-card">
      <div className="destination-image" onClick={() => onSelect(destination)}>
        <img src={destination.image} alt={destination.name} loading="lazy" />
        <span className="destination-category">{destination.category}</span>
        <button className={`heart-button ${favorite ? "hearted" : ""}`} onClick={e => { e.stopPropagation(); onFavorite(destination.id); }} aria-label="Toggle favorite">{favorite ? "♥" : "♡"}</button>
        <span className="image-rating">★ {destination.rating}</span>
      </div>
      <div className="destination-info">
        <div className="destination-location">⌖ {destination.country}</div>
        <div className="destination-title-row"><h3>{destination.name}</h3><span className="duration">◷ {destination.duration}</span></div>
        <p>{destination.description}</p>
        <div className="destination-bottom">
          <div><span>Starting from</span><strong>${destination.price.toLocaleString()}<small> / person</small></strong></div>
          <button className="card-button" onClick={() => onBook(destination)}>Book trip ↗</button>
        </div>
      </div>
    </article>
  );
}

function DestinationModal({ destination, favorite, onFavorite, onClose, onBook }) {
  return (
    <div className="modal-overlay" onMouseDown={e => e.target === e.currentTarget && onClose()}>
      <div className="destination-modal">
        <button className="modal-close" onClick={onClose}>×</button>
        <img className="modal-cover" src={destination.image} alt={destination.name} />
        <div className="modal-body">
          <span className="eyebrow">{destination.category} · {destination.country}</span>
          <h2>{destination.name}</h2>
          <div className="modal-rating">★ {destination.rating} <span>·</span> {destination.duration}</div>
          <p>{destination.description}</p>
          <h4>What's included</h4>
          <div className="included-grid">
            {destination.includes.map(item => <span key={item}>✓ {item}</span>)}
          </div>
          <div className="modal-book-row">
            <div><span>Starting from</span><strong>${destination.price.toLocaleString()} <small>/ person</small></strong></div>
            <button className="primary-cta" onClick={onBook}>Book this trip ↗</button>
            <button className={`heart-button modal-heart ${favorite ? "hearted" : ""}`} onClick={onFavorite}>{favorite ? "♥" : "♡"}</button>
          </div>
        </div>
      </div>
    </div>
  );
}

function BookingModal({ destination, onClose, onSubmit }) {
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    startDate: "",
    endDate: "",
    travelers: 1,
    requests: ""
  });

  const [error, setError] = useState("");

  const today = new Date().toISOString().slice(0, 10);
  const total = destination.price * Number(form.travelers);

  const change = e => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const submit = e => {
    e.preventDefault();
    if (form.startDate < today) {
      setError("The departure date cannot be in the past.");
      return;
    }
    if (form.endDate <= form.startDate) {
      setError("The return date must be after the departure date.");
      return;
    }
    setError("");
    onSubmit({ ...form, travelers: Number(form.travelers), total });
  };

  return (
    <div className="modal-overlay" onMouseDown={e => e.target === e.currentTarget && onClose()}>
      <div className="booking-modal">
        <div className="booking-modal-heading">
          <div><span className="eyebrow">RESERVE YOUR ADVENTURE</span><h2>Book your trip</h2></div>
          <button className="modal-close" onClick={onClose}>×</button>
        </div>
        <div className="booking-destination">
          <img src={destination.image} alt={destination.name} />
          <div><strong>{destination.name}</strong><span>{destination.country} · {destination.duration}</span></div>
          <strong>${destination.price.toLocaleString()}<small>/ person</small></strong>
        </div>
        <form onSubmit={submit}>
          <div className="booking-form-grid">
            <label>Full name<input required name="fullName" value={form.fullName} onChange={change} placeholder="Your full name" /></label>
            <label>Email address<input required type="email" name="email" value={form.email} onChange={change} placeholder="you@example.com" /></label>
            <label>Phone number<input required type="tel" name="phone" value={form.phone} onChange={change} placeholder="+1 234 567 890" /></label>
            <label>Number of travelers<select name="travelers" value={form.travelers} onChange={change}>{[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(n => <option key={n} value={n}>{n} {n === 1 ? "traveler" : "travelers"}</option>)}</select></label>
            <label>Departure date<input required type="date" min={today} name="startDate" value={form.startDate} onChange={change} /></label>
            <label>Return date<input required type="date" min={form.startDate || today} name="endDate" value={form.endDate} onChange={change} /></label>
          </div>
          <label className="request-label">Special requests<textarea name="requests" value={form.requests} onChange={change} rows="3" placeholder="Any special requirements?" /></label>
          {error && <p className="form-error">{error}</p>}
          <div className="booking-total"><span>Estimated total ({form.travelers} traveler(s))</span><strong>${total.toLocaleString()}</strong></div>
          <button type="submit" className="primary-cta submit-booking">Confirm booking ↗</button>
          <p className="demo-notice">Demo booking only. No payment will be collected.</p>
        </form>
      </div>
    </div>
  );
}

function EmptyState({ title, text, onClick }) {
  return (
    <div className="empty-state">
      <div className="empty-icon">✧</div>
      <h3>{title}</h3>
      <p>{text}</p>
      {onClick && <button className="primary-cta" onClick={onClick}>Explore destinations ↗</button>}
    </div>
  );
}

export default App;
