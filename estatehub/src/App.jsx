
import React, { useEffect, useMemo, useState } from "react";
import {
  Search, MapPin, BedDouble, Bath, Maximize,
  Heart, Plus, Menu, X, Home, SlidersHorizontal,
  ChevronRight, ChevronLeft, LayoutGrid, List,
  User, Phone, Mail, Building2, Trash2, Edit,
  ArrowLeft, CheckCircle, CalendarDays
} from "lucide-react";
import "./App.css";

const initialProperties = [
  {
    id: 1,
    title: "Modern Luxury Villa",
    location: "Beverly Hills, California",
    price: 1250000,
    type: "Villa",
    purpose: "Sale",
    bedrooms: 5,
    bathrooms: 4,
    area: 3200,
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1000",
    description: "A beautiful modern villa featuring spacious interiors, a private swimming pool, landscaped garden and stunning architectural details.",
    agent: "Sarah Johnson",
    phone: "+1 555 0123",
    featured: true
  },
  {
    id: 2,
    title: "Contemporary City Apartment",
    location: "Manhattan, New York",
    price: 3500,
    type: "Apartment",
    purpose: "Rent",
    bedrooms: 2,
    bathrooms: 2,
    area: 1200,
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1000",
    description: "Stylish city apartment with modern furnishings, large windows and convenient access to restaurants and transportation.",
    agent: "Michael Brown",
    phone: "+1 555 0124",
    featured: true
  },
  {
    id: 3,
    title: "Beautiful Family House",
    location: "Austin, Texas",
    price: 650000,
    type: "House",
    purpose: "Sale",
    bedrooms: 4,
    bathrooms: 3,
    area: 2400,
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1000",
    description: "An inviting family home with spacious rooms, a modern kitchen and an outdoor entertainment area.",
    agent: "Emily Davis",
    phone: "+1 555 0125",
    featured: false
  },
  {
    id: 4,
    title: "Minimalist Beach House",
    location: "Miami, Florida",
    price: 890000,
    type: "House",
    purpose: "Sale",
    bedrooms: 3,
    bathrooms: 3,
    area: 2100,
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1000",
    description: "Beautiful coastal living with open-plan spaces and relaxing views.",
    agent: "David Wilson",
    phone: "+1 555 0126",
    featured: true
  },
  {
    id: 5,
    title: "Elegant Modern Apartment",
    location: "Chicago, Illinois",
    price: 2800,
    type: "Apartment",
    purpose: "Rent",
    bedrooms: 2,
    bathrooms: 1,
    area: 1050,
    image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1000",
    description: "Elegant apartment with a spacious living room and beautiful modern finishes.",
    agent: "Olivia Taylor",
    phone: "+1 555 0127",
    featured: false
  },
  {
    id: 6,
    title: "Luxury Countryside Villa",
    location: "Napa Valley, California",
    price: 1750000,
    type: "Villa",
    purpose: "Sale",
    bedrooms: 6,
    bathrooms: 5,
    area: 4200,
    image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1000",
    description: "Exceptional countryside estate with premium finishes and extensive outdoor space.",
    agent: "James Anderson",
    phone: "+1 555 0128",
    featured: true
  }
];

const currency = price =>
  "$" + Number(price).toLocaleString("en-US");

function App() {
  const [properties, setProperties] = useState(() => {
    try {
      const saved = localStorage.getItem("estatehub-properties");
      return saved ? JSON.parse(saved) : initialProperties;
    } catch {
      return initialProperties;
    }
  });

  const [favorites, setFavorites] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("estatehub-favorites")) || [];
    } catch {
      return [];
    }
  });

  const [page, setPage] = useState("Home");
  const [selected, setSelected] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [mobileMenu, setMobileMenu] = useState(false);

  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("");
  const [purpose, setPurpose] = useState("All");
  const [type, setType] = useState("All");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [bedrooms, setBedrooms] = useState("Any");
  const [sort, setSort] = useState("Latest");

  const emptyForm = {
    title: "",
    location: "",
    price: "",
    type: "House",
    purpose: "Sale",
    bedrooms: "3",
    bathrooms: "2",
    area: "",
    image: "",
    description: "",
    agent: "",
    phone: ""
  };

  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    localStorage.setItem(
      "estatehub-properties",
      JSON.stringify(properties)
    );
  }, [properties]);

  useEffect(() => {
    localStorage.setItem(
      "estatehub-favorites",
      JSON.stringify(favorites)
    );
  }, [favorites]);

  const filteredProperties = useMemo(() => {
    let result = [...properties];

    if (page === "Favorites") {
      result = result.filter(p => favorites.includes(p.id));
    }

    if (page === "My Listings") {
      result = result.filter(p => p.owner === "me");
    }

    if (purpose !== "All") {
      result = result.filter(p => p.purpose === purpose);
    }

    if (type !== "All") {
      result = result.filter(p => p.type === type);
    }

    if (location.trim()) {
      result = result.filter(p =>
        p.location.toLowerCase().includes(location.toLowerCase())
      );
    }

    if (search.trim()) {
      result = result.filter(p =>
        (p.title + " " + p.location + " " + p.type)
          .toLowerCase()
          .includes(search.toLowerCase())
      );
    }

    if (minPrice) {
      result = result.filter(p => p.price >= Number(minPrice));
    }

    if (maxPrice) {
      result = result.filter(p => p.price <= Number(maxPrice));
    }

    if (bedrooms !== "Any") {
      result = result.filter(p => p.bedrooms >= Number(bedrooms));
    }

    if (sort === "Price: Low to High") {
      result.sort((a, b) => a.price - b.price);
    } else if (sort === "Price: High to Low") {
      result.sort((a, b) => b.price - a.price);
    } else {
      result.sort((a, b) => b.id - a.id);
    }

    return result;
  }, [
    properties, favorites, page, purpose,
    type, location, search, minPrice,
    maxPrice, bedrooms, sort
  ]);

  const toggleFavorite = id => {
    setFavorites(prev =>
      prev.includes(id)
        ? prev.filter(x => x !== id)
        : [...prev, id]
    );
  };

  const resetFilters = () => {
    setSearch("");
    setLocation("");
    setPurpose("All");
    setType("All");
    setMinPrice("");
    setMaxPrice("");
    setBedrooms("Any");
    setSort("Latest");
  };

  const openAddForm = () => {
    setForm(emptyForm);
    setEditingId(null);
    setShowForm(true);
    setSelected(null);
  };

  const openEditForm = property => {
    setForm({
      ...emptyForm,
      ...property
    });
    setEditingId(property.id);
    setShowForm(true);
    setSelected(null);
  };

  const handleSubmit = e => {
    e.preventDefault();

    const propertyData = {
      ...form,
      price: Number(form.price),
      bedrooms: Number(form.bedrooms),
      bathrooms: Number(form.bathrooms),
      area: Number(form.area),
      owner: editingId
        ? properties.find(p => p.id === editingId)?.owner || "me"
        : "me"
    };

    if (editingId) {
      setProperties(prev =>
        prev.map(p =>
          p.id === editingId
            ? { ...p, ...propertyData }
            : p
        )
      );
    } else {
      setProperties(prev => [
        { ...propertyData, id: Date.now(), featured: false },
        ...prev
      ]);
    }

    setShowForm(false);
    setForm(emptyForm);
    setPage("My Listings");
  };

  const deleteProperty = id => {
    if (window.confirm("Are you sure you want to delete this listing?")) {
      setProperties(prev => prev.filter(p => p.id !== id));
      setFavorites(prev => prev.filter(x => x !== id));
      setSelected(null);
    }
  };

  const navigate = name => {
    setPage(name);
    setSelected(null);
    setShowForm(false);
    setMobileMenu(false);
  };

  const navItems = [
    { name: "Home", icon: Home },
    { name: "Explore", icon: Search },
    { name: "Favorites", icon: Heart },
    { name: "My Listings", icon: Building2 }
  ];

  const title = page === "Home"
    ? "Find Your Perfect Property"
    : page === "Favorites"
    ? "Saved Properties"
    : page === "My Listings"
    ? "My Property Listings"
    : "Explore Properties";

  return (
    <div className="estate-app">

      {/* Navigation */}
      <header className="navbar">
        <button className="brand" onClick={() => navigate("Home")}>
          <span className="brand-logo"><Building2 size={24}/></span>
          Estate<span>Hub</span>
        </button>

        <nav className={mobileMenu ? "nav-links open" : "nav-links"}>
          {navItems.map(item => (
            <button
              key={item.name}
              className={page === item.name ? "nav-link active" : "nav-link"}
              onClick={() => navigate(item.name)}
            >
              <item.icon size={16}/>
              {item.name}
            </button>
          ))}
        </nav>

        <div className="nav-actions">
          <button className="add-property-btn" onClick={openAddForm}>
            <Plus size={17}/> Add Property
          </button>
          <button
            className="mobile-toggle"
            onClick={() => setMobileMenu(!mobileMenu)}
          >
            {mobileMenu ? <X/> : <Menu/>}
          </button>
        </div>
      </header>

      {/* Hero */}
      {page === "Home" && !selected && !showForm && (
        <section className="hero">
          <div className="hero-content">
            <span className="eyebrow">YOUR NEXT CHAPTER STARTS HERE</span>
            <h1>Discover a place<br/>you'll love to <span>call home.</span></h1>
            <p>
              Explore thousands of properties and find the perfect
              space for your lifestyle.
            </p>

            <div className="hero-search">
              <div className="search-input">
                <MapPin size={19}/>
                <div>
                  <label>Location</label>
                  <input
                    placeholder="City or neighborhood"
                    value={location}
                    onChange={e => setLocation(e.target.value)}
                  />
                </div>
              </div>

              <div className="search-divider"/>

              <div className="search-input">
                <Home size={19}/>
                <div>
                  <label>Property type</label>
                  <select
                    value={type}
                    onChange={e => setType(e.target.value)}
                  >
                    <option value="All">All types</option>
                    <option>House</option>
                    <option>Apartment</option>
                    <option>Villa</option>
                    <option>Land</option>
                  </select>
                </div>
              </div>

              <button
                className="hero-search-btn"
                onClick={() => navigate("Explore")}
              >
                <Search size={18}/> Search
              </button>
            </div>
          </div>
        </section>
      )}

      {/* Main listing content */}
      {!selected && !showForm && (
        <main className="container">
          <div className="listing-heading">
            <div>
              <span className="eyebrow">EXPLORE REAL ESTATE</span>
              <h2>{title}</h2>
              <p>
                {filteredProperties.length} properties available
              </p>
            </div>

            <div className="sort-control">
              <label>Sort by</label>
              <select
                value={sort}
                onChange={e => setSort(e.target.value)}
              >
                <option>Latest</option>
                <option>Price: Low to High</option>
                <option>Price: High to Low</option>
              </select>
            </div>
          </div>

          {/* Filters */}
          <section className="filters">
            <div className="filter-search">
              <Search size={18}/>
              <input
                placeholder="Search properties..."
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
            </div>

            <select
              value={purpose}
              onChange={e => setPurpose(e.target.value)}
            >
              <option value="All">Buy or Rent</option>
              <option value="Sale">For Sale</option>
              <option value="Rent">For Rent</option>
            </select>

            <select
              value={type}
              onChange={e => setType(e.target.value)}
            >
              <option value="All">All Property Types</option>
              <option>House</option>
              <option>Apartment</option>
              <option>Villa</option>
              <option>Land</option>
            </select>

            <select
              value={bedrooms}
              onChange={e => setBedrooms(e.target.value)}
            >
              <option value="Any">Any Bedrooms</option>
              <option value="1">1+ Bedrooms</option>
              <option value="2">2+ Bedrooms</option>
              <option value="3">3+ Bedrooms</option>
              <option value="4">4+ Bedrooms</option>
              <option value="5">5+ Bedrooms</option>
            </select>

            <button className="reset-btn" onClick={resetFilters}>
              <SlidersHorizontal size={16}/> Reset
            </button>
          </section>

          <div className="price-filters">
            <div>
              <label>Minimum Price ($)</label>
              <input
                type="number"
                min="0"
                placeholder="No minimum"
                value={minPrice}
                onChange={e => setMinPrice(e.target.value)}
              />
            </div>
            <div>
              <label>Maximum Price ($)</label>
              <input
                type="number"
                min="0"
                placeholder="No maximum"
                value={maxPrice}
                onChange={e => setMaxPrice(e.target.value)}
              />
            </div>
          </div>

          {/* Property cards */}
          <section className="property-grid">
            {filteredProperties.map(property => (
              <article className="property-card" key={property.id}>
                <div className="property-image">
                  <img src={property.image} alt={property.title}/>
                  <span className="purpose-tag">
                    {property.purpose === "Sale" ? "For Sale" : "For Rent"}
                  </span>

                  {property.featured && (
                    <span className="featured-tag">Featured</span>
                  )}

                  <button
                    className={`favorite-btn ${
                      favorites.includes(property.id) ? "liked" : ""
                    }`}
                    onClick={() => toggleFavorite(property.id)}
                  >
                    <Heart
                      size={19}
                      fill={favorites.includes(property.id) ? "currentColor" : "none"}
                    />
                  </button>
                </div>

                <div className="property-info">
                  <div className="property-price">
                    {currency(property.price)}
                    {property.purpose === "Rent" && <small>/ month</small>}
                  </div>

                  <h3>{property.title}</h3>

                  <p className="property-location">
                    <MapPin size={15}/> {property.location}
                  </p>

                  <div className="property-features">
                    <span><BedDouble size={16}/> {property.bedrooms} Beds</span>
                    <span><Bath size={16}/> {property.bathrooms} Baths</span>
                    <span><Maximize size={16}/> {property.area} sqft</span>
                  </div>

                  <button
                    className="details-btn"
                    onClick={() => setSelected(property)}
                  >
                    View Property <ChevronRight size={17}/>
                  </button>
                </div>
              </article>
            ))}
          </section>

          {filteredProperties.length === 0 && (
            <div className="no-results">
              <Building2 size={45}/>
              <h3>No properties found</h3>
              <p>Try adjusting your search filters.</p>
              <button className="primary-btn" onClick={resetFilters}>
                Clear Filters
              </button>
            </div>
          )}
        </main>
      )}

      {/* Property details */}
      {selected && (
        <main className="container details-page">
          <button
            className="back-btn"
            onClick={() => setSelected(null)}
          >
            <ArrowLeft size={18}/> Back to listings
          </button>

          <div className="details-image">
            <img src={selected.image} alt={selected.title}/>
          </div>

          <div className="details-layout">
            <div className="details-main">
              <span className="eyebrow">{selected.purpose === "Sale" ? "PROPERTY FOR SALE" : "PROPERTY FOR RENT"}</span>
              <h1>{selected.title}</h1>
              <p className="property-location">
                <MapPin size={17}/> {selected.location}
              </p>

              <h2 className="details-price">
                {currency(selected.price)}
                {selected.purpose === "Rent" && <small> / month</small>}
              </h2>

              <div className="details-features">
                <div><BedDouble/><strong>{selected.bedrooms}</strong><small>Bedrooms</small></div>
                <div><Bath/><strong>{selected.bathrooms}</strong><small>Bathrooms</small></div>
                <div><Maximize/><strong>{selected.area}</strong><small>Square feet</small></div>
              </div>

              <h3>About this property</h3>
              <p className="description">{selected.description}</p>

              <button
                className="outline-favorite"
                onClick={() => toggleFavorite(selected.id)}
              >
                <Heart
                  size={18}
                  fill={favorites.includes(selected.id) ? "currentColor" : "none"}
                />
                {favorites.includes(selected.id) ? "Saved to Favorites" : "Save Property"}
              </button>
            </div>

            <aside className="agent-card">
              <h3>Contact Property Agent</h3>
              <div className="agent-avatar">
                {selected.agent.charAt(0)}
              </div>
              <h4>{selected.agent}</h4>
              <p>Real Estate Agent</p>
              <a href={`tel:${selected.phone}`}>
                <Phone size={17}/> {selected.phone}
              </a>
              <button
                className="primary-btn"
                onClick={() => alert("Contact the property agent using the phone number above.")}
              >
                Contact Agent
              </button>

              {selected.owner === "me" && (
                <div className="owner-actions">
                  <button onClick={() => openEditForm(selected)}>
                    <Edit size={16}/> Edit
                  </button>
                  <button onClick={() => deleteProperty(selected.id)}>
                    <Trash2 size={16}/> Delete
                  </button>
                </div>
              )}
            </aside>
          </div>
        </main>
      )}

      {/* Add/Edit property form */}
      {showForm && (
        <main className="container form-page">
          <button
            className="back-btn"
            onClick={() => setShowForm(false)}
          >
            <ArrowLeft size={18}/> Back
          </button>

          <div className="form-container">
            <div className="form-heading">
              <span className="eyebrow">PROPERTY MANAGEMENT</span>
              <h1>{editingId ? "Edit Property" : "Add New Property"}</h1>
              <p>Fill in the information to publish your property listing.</p>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="form-grid">
                <div className="form-group full">
                  <label>Property Title</label>
                  <input
                    required
                    placeholder="e.g. Modern Luxury Villa"
                    value={form.title}
                    onChange={e => setForm({...form, title: e.target.value})}
                  />
                </div>

                <div className="form-group full">
                  <label>Location</label>
                  <input
                    required
                    placeholder="City, State or Neighborhood"
                    value={form.location}
                    onChange={e => setForm({...form, location: e.target.value})}
                  />
                </div>

                <div className="form-group">
                  <label>Price ($)</label>
                  <input
                    required
                    type="number"
                    min="1"
                    value={form.price}
                    onChange={e => setForm({...form, price: e.target.value})}
                  />
                </div>

                <div className="form-group">
                  <label>Purpose</label>
                  <select
                    value={form.purpose}
                    onChange={e => setForm({...form, purpose: e.target.value})}
                  >
                    <option value="Sale">For Sale</option>
                    <option value="Rent">For Rent</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Property Type</label>
                  <select
                    value={form.type}
                    onChange={e => setForm({...form, type: e.target.value})}
                  >
                    <option>House</option>
                    <option>Apartment</option>
                    <option>Villa</option>
                    <option>Land</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Bedrooms</label>
                  <input
                    type="number"
                    min="0"
                    required
                    value={form.bedrooms}
                    onChange={e => setForm({...form, bedrooms: e.target.value})}
                  />
                </div>

                <div className="form-group">
                  <label>Bathrooms</label>
                  <input
                    type="number"
                    min="0"
                    required
                    value={form.bathrooms}
                    onChange={e => setForm({...form, bathrooms: e.target.value})}
                  />
                </div>

                <div className="form-group">
                  <label>Area (sqft)</label>
                  <input
                    type="number"
                    min="1"
                    required
                    value={form.area}
                    onChange={e => setForm({...form, area: e.target.value})}
                  />
                </div>

                <div className="form-group full">
                  <label>Property Image URL</label>
                  <input
                    type="url"
                    required
                    placeholder="https://example.com/property.jpg"
                    value={form.image}
                    onChange={e => setForm({...form, image: e.target.value})}
                  />
                </div>

                <div className="form-group full">
                  <label>Description</label>
                  <textarea
                    rows="4"
                    required
                    value={form.description}
                    onChange={e => setForm({...form, description: e.target.value})}
                  />
                </div>

                <div className="form-group">
                  <label>Agent Name</label>
                  <input
                    required
                    value={form.agent}
                    onChange={e => setForm({...form, agent: e.target.value})}
                  />
                </div>

                <div className="form-group">
                  <label>Agent Phone</label>
                  <input
                    required
                    value={form.phone}
                    onChange={e => setForm({...form, phone: e.target.value})}
                  />
                </div>
              </div>

              <div className="form-actions">
                <button
                  type="button"
                  className="secondary-btn"
                  onClick={() => setShowForm(false)}
                >
                  Cancel
                </button>
                <button className="primary-btn" type="submit">
                  <CheckCircle size={17}/>
                  {editingId ? "Save Changes" : "Publish Listing"}
                </button>
              </div>
            </form>
          </div>
        </main>
      )}

      <footer className="footer">
        <div className="brand">
          <Building2/> Estate<span>Hub</span>
        </div>
        <p>Find your place. Build your future.</p>
        <small>© 2026 EstateHub. All rights reserved.</small>
      </footer>
    </div>
  );
}

export default App;
