import { useMemo, useState } from "react";
import products, { categories } from "./products";
import "./App.css";

const whatsappNumber = "918779896167";
const shopHours = "7:00 AM – 10:00 PM";
const shopLocation = "Bhatwadi, Ghatkopar West, Mumbai, Maharashtra";

const storePhotos = [
  {
    src: "/images/storefront.jpg",
    alt: "Front entrance of Sampat Stores in Bhatwadi, Ghatkopar",
    title: "Our Storefront",
    subtitle: "संपत स्टोअर्स · Serving since 1972",
    className: "store-photo-tall",
  },
  {
    src: "/images/interior-rice.jpg",
    alt: "Rice and grain sacks displayed inside Sampat Stores",
    title: "Grains & Rice",
    subtitle: "A variety of everyday essentials",
    className: "",
  },
  {
    src: "/images/interior-wide.jpg",
    alt: "Wide view of the grocery and provisions inside Sampat Stores",
    title: "Inside the Store",
    subtitle: "A neighbourhood store built on trust",
    className: "",
  },
];

function App() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [sortBy, setSortBy] = useState("default");
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  const filteredProducts = useMemo(() => {
    const query = search.trim().toLowerCase();

    const result = products.filter((product) => {
      const matchesSearch =
        !query ||
        product.name.toLowerCase().includes(query) ||
        product.english.toLowerCase().includes(query);

      const matchesCategory =
        activeCategory === "All" || product.category === activeCategory;

      return matchesSearch && matchesCategory;
    });

    switch (sortBy) {
      case "low-high":
        result.sort((a, b) => a.price - b.price);
        break;
      case "high-low":
        result.sort((a, b) => b.price - a.price);
        break;
      case "name":
        result.sort((a, b) => a.english.localeCompare(b.english));
        break;
      default:
        break;
    }

    return result;
  }, [search, activeCategory, sortBy]);

  const clearFilters = () => {
    setSearch("");
    setActiveCategory("All");
    setSortBy("default");
  };

  const openWhatsApp = (message) => {
    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const enquire = (product) => {
    openWhatsApp(
      `Hello Sampat Stores! I would like to enquire about:\n${product.name} (${product.english})\nPrice displayed: ₹${product.price}/kg`
    );
  };

  const enquireWholesale = () => {
    openWhatsApp(
      "Hello Sampat Stores! I would like to enquire about wholesale purchases."
    );
  };

  const isHomePage = window.location.pathname === "/";

  if (!isHomePage) {
    return (
      <div className="not-found">
        <span className="not-found-year">१९७२</span>
        <p className="section-kicker">PAGE NOT FOUND</p>
        <h1>ही पेज सापडली नाही.</h1>
        <p>The page you're looking for doesn't exist or may have moved.</p>
        <a href="/" className="primary-button">Back to Home →</a>
      </div>
    );
  }

  return (
    <div className="website">
      <div className="announcement">
        ✦ १९७२ पासून आपल्या सेवेत | Serving generations since 1972 ✦
      </div>

      <header className="header">
        <a href="#home" className="brand" onClick={closeMenu}>
          <div>
            <h1>SAMPAT STORES</h1>
            <p>संपत स्टोअर्स · EST. 1972</p>
          </div>
        </a>

        <nav
          id="mobile-navigation"
          className={`navigation ${menuOpen ? "navigation-open" : ""}`}
          aria-label="Main navigation"
        >
          <a href="#home" onClick={closeMenu}>मुख्यपृष्ठ <span>Home</span></a>
          <a href="#products" onClick={closeMenu}>उत्पादने <span>Products</span></a>
          <a href="#about" onClick={closeMenu}>आमच्याबद्दल <span>About</span></a>
          <a href="#services" onClick={closeMenu}>सेवा <span>Services</span></a>
          <a href="#contact" onClick={closeMenu}>संपर्क <span>Contact</span></a>
        </nav>

        <a
          className="header-contact"
          href={`https://wa.me/${whatsappNumber}`}
          target="_blank"
          rel="noreferrer"
        >
          WhatsApp ↗
        </a>

        <button
          type="button"
          className={`menu-toggle ${menuOpen ? "menu-active" : ""}`}
          onClick={() => setMenuOpen((previous) => !previous)}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
        >
          <span />
          <span />
          <span />
        </button>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-content">
            <div className="eyebrow">
              <span /> A LEGACY OF TRUST SINCE 1972
            </div>

            <h2>
              परंपरेची चव,
              <br />
              <span>विश्वासाची साथ.</span>
            </h2>

            <h3>Tradition in every grain. Trust in every purchase.</h3>

            <p>
              दर्जेदार धान्य, कडधान्य आणि रोजच्या गरजेच्या वस्तू.
              <br />
              Quality grains, pulses and everyday essentials for your family.
            </p>

            <div className="hero-buttons">
              <a href="#products" className="primary-button">
                उत्पादने पहा · Explore Products →
              </a>
              <a href="#about" className="secondary-button">
                आमची कहाणी · Our Story
              </a>
            </div>

            <div className="hero-note">
              ✳ Family-owned · Ghatkopar, Mumbai
            </div>
          </div>

          <div className="hero-visual">
            <div
              className="hero-image"
              style={{ position: "relative", overflow: "hidden" }}
            >
              <img
                src="/images/storefront.jpg"
                alt="Sampat Stores storefront"
                style={{
                  position: "absolute",
                  inset: 0,
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  objectPosition: "center 40%",
                }}
              />
              <div
                aria-hidden="true"
                style={{
                  position: "absolute",
                  inset: 0,
                  background: "linear-gradient(180deg, transparent 45%, rgba(15, 35, 22, 0.72))",
                }}
              />
              <div className="image-label" style={{ position: "relative", zIndex: 1 }}>
                <span>EST.</span>
                <strong>1972</strong>
                <small>Serving generations</small>
              </div>
            </div>
            <div className="floating-note">
              <span>🌾</span>
              <div>
                <strong>54 Years</strong>
                <small>Of family tradition</small>
              </div>
            </div>
          </div>
        </section>

        <section className="trust-strip">
          <div>
            <span>✦</span>
            <strong>५४ वर्षांचा वारसा</strong>
            <small>54 Years of Legacy</small>
          </div>
          <div>
            <span>✦</span>
            <strong>कुटुंबाचा व्यवसाय</strong>
            <small>Family Owned</small>
          </div>
          <div>
            <span>✦</span>
            <strong>दर्जेदार उत्पादने</strong>
            <small>Quality Products</small>
          </div>
          <div>
            <span>✦</span>
            <strong>आपल्या सेवेत</strong>
            <small>Serving Ghatkopar</small>
          </div>
        </section>

        <section
          className="store-gallery"
          id="store-gallery"
          style={{ padding: "82px 8%", background: "#faf9f4" }}
        >
          <div className="section-heading">
            <span className="section-kicker">A GLIMPSE OF OUR STORE</span>
            <h2>आमचे दुकान <span>| Inside Sampat Stores</span></h2>
            <p>आमच्या दुकानाची एक छोटीशी झलक · A little look inside our store.</p>
          </div>

          <div
            className="store-gallery-grid"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 260px), 1fr))",
              gap: "18px",
              alignItems: "stretch",
            }}
          >
            {storePhotos.map((photo) => (
              <figure
                key={photo.src}
                style={{
                  margin: 0,
                  minWidth: 0,
                  background: "#fff",
                  border: "1px solid #e9e6da",
                  borderRadius: "7px",
                  overflow: "hidden",
                  boxShadow: "0 8px 24px rgba(24, 55, 37, 0.07)",
                }}
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  style={{
                    display: "block",
                    width: "100%",
                    height: "310px",
                    objectFit: "cover",
                    objectPosition: photo.src.includes("storefront") ? "center 35%" : "center",
                  }}
                />
                <figcaption style={{ padding: "17px 18px 19px" }}>
                  <strong
                    style={{
                      display: "block",
                      color: "#183725",
                      fontSize: "14px",
                      marginBottom: "5px",
                    }}
                  >
                    {photo.title}
                  </strong>
                  <span style={{ color: "#777d72", fontSize: "11px" }}>
                    {photo.subtitle}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="categories-section">
          <div className="section-heading">
            <span className="section-kicker">EXPLORE OUR STORE</span>
            <h2>आमच्या श्रेणी <span>| Our Categories</span></h2>
            <p>तुमच्या रोजच्या गरजांसाठी सर्व काही एकाच ठिकाणी.</p>
          </div>

          <div className="category-grid">
            {categories.map((category, index) => (
              <button
                type="button"
                className="category-card"
                key={category.id}
                onClick={() => {
                  setActiveCategory(category.name);
                  document.getElementById("products")?.scrollIntoView({
                    behavior: "smooth",
                  });
                }}
              >
                <span className="category-icon">
                  {["🫘", "🌾", "🌿", "🫙", "🍯"][index]}
                </span>
                <strong>{category.name}</strong>
                <small>{category.english}</small>
                <span className="category-arrow">↗</span>
              </button>
            ))}
          </div>
        </section>

        <section className="products-section" id="products">
          <div className="section-heading">
            <span className="section-kicker">OUR COMPLETE CATALOGUE</span>
            <h2>आमची उत्पादने <span>| Our Products</span></h2>
            <p>
              {products.length} उत्पादने · Browse our complete product collection
            </p>
          </div>

          <div className="product-controls">
            <div className="search-box">
              <span aria-hidden="true">⌕</span>
              <input
                type="search"
                placeholder="उत्पादन शोधा | Search in Marathi or English..."
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                aria-label="Search products in Marathi or English"
              />
            </div>

            <select
              value={activeCategory}
              onChange={(event) => setActiveCategory(event.target.value)}
              aria-label="Filter by category"
            >
              <option value="All">सर्व श्रेणी | All Categories</option>
              {categories.map((category) => (
                <option key={category.id} value={category.name}>
                  {category.name} | {category.english}
                </option>
              ))}
            </select>

            <select
              value={sortBy}
              onChange={(event) => setSortBy(event.target.value)}
              aria-label="Sort products"
            >
              <option value="default">Default Order</option>
              <option value="low-high">Price: Low to High</option>
              <option value="high-low">Price: High to Low</option>
              <option value="name">Name: A to Z</option>
            </select>

            <button type="button" className="clear-filters" onClick={clearFilters}>
              Clear Filters ↺
            </button>
          </div>

          <div className="catalogue-count" aria-live="polite">
            Showing <strong>{filteredProducts.length}</strong> of{" "}
            <strong>{products.length}</strong> products
          </div>

          <div className="product-grid">
            {filteredProducts.map((product, index) => (
              <article className="product-card" key={product.id}>
                <div className={`product-art product-art-${index % 5}`}>
                  <span aria-hidden="true">
                    {["✦", "❋", "❖", "✧", "◈"][index % 5]}
                  </span>
                </div>

                <div className="product-info">
                  <h3>{product.name}</h3>
                  <p>{product.english}</p>

                  <div className="product-bottom">
                    <strong>
                      ₹{product.price}
                      <small> / kg</small>
                    </strong>
                    <button type="button" onClick={() => enquire(product)}>
                      Enquire ↗
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <div className="no-results">
              <span>⌕</span>
              <h3>उत्पादने सापडली नाहीत</h3>
              <p>No products found. Try another search.</p>
              <button type="button" onClick={clearFilters}>Clear Filters</button>
            </div>
          )}

          <p className="price-note">
            सर्व किंमती प्रति किलो आहेत. किंमती बदलू शकतात.
            खरेदीपूर्वी दुकानात खात्री करा.
            <br />
            All prices are per kg and subject to change. Please confirm before purchase.
          </p>
        </section>

        <section className="about-section" id="about">
          <div className="about-mark">१९७२</div>
          <div className="about-content">
            <span className="section-kicker">OUR STORY</span>
            <h2>
              एक विश्वासाचा वारसा.
              <br />
              <span>A Legacy of Trust.</span>
            </h2>
            <p>
              १९७२ पासून संपत स्टोअर्स आपल्या ग्राहकांच्या सेवेत आहे.
              पिढ्यानपिढ्या जपलेला विश्वास आणि कुटुंबाचा वारसा हीच आमची खरी ओळख आहे.
            </p>
            <p>
              Serving Ghatkopar since 1972, Sampat Stores is a family-run
              business built on generations of trust and service.
            </p>
            <a href="#contact" className="about-link">
              आमच्याशी संपर्क साधा · Get in Touch →
            </a>
          </div>
        </section>

        <section className="services-section" id="services">
          <div className="section-heading">
            <span className="section-kicker">MORE THAN GROCERIES</span>
            <h2>आमच्या सेवा <span>| Our Services</span></h2>
          </div>

          <div className="services-grid">
            <div><span>🛒</span><strong>किराणा सामान</strong><small>Groceries</small></div>
            <div><span>📦</span><strong>घाऊक विक्री</strong><small>Wholesale Enquiries</small></div>
            <div><span>📚</span><strong>स्टेशनरी</strong><small>Stationery</small></div>
            <div><span>🖨️</span><strong>झेरॉक्स व प्रिंटिंग</strong><small>Xerox & Printing</small></div>
          </div>

          <div className="wholesale-panel">
            <div>
              <span className="section-kicker">BULK & WHOLESALE</span>
              <h3>मोठ्या प्रमाणात खरेदी करायची आहे?</h3>
              <p>For bulk purchases and wholesale enquiries, get in touch with us.</p>
            </div>
            <button type="button" className="primary-button" onClick={enquireWholesale}>
              Wholesale Enquiry ↗
            </button>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <span className="section-kicker">COME SAY HELLO</span>
          <h2>आम्हाला भेट द्या! <span>| Visit Us!</span></h2>
          <p>तुमच्या सेवेत, १९७२ पासून.</p>
          <p>Serving you with trust, since 1972.</p>

          <div className="contact-details">
            <div>
              <span>📍</span>
              <strong>आमचे ठिकाण | Location</strong>
              <p>{shopLocation}</p>
            </div>
            <div>
              <span>🕒</span>
              <strong>दुकानाची वेळ | Store Hours</strong>
              <p>Every day · {shopHours}</p>
            </div>
            <div>
              <span>☏</span>
              <strong>WhatsApp</strong>
              <p>87798 96167</p>
            </div>
          </div>

          <a
            href={`https://wa.me/${whatsappNumber}`}
            target="_blank"
            rel="noreferrer"
            className="primary-button"
          >
            WhatsApp Enquiry ↗
          </a>

          <small>
            Exact shop address and map directions will be added when confirmed.
          </small>
        </section>
      </main>

      <a
        href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
          "Hello Sampat Stores! I would like to make an enquiry."
        )}`}
        className="floating-whatsapp"
        target="_blank"
        rel="noreferrer"
        aria-label="Contact Sampat Stores on WhatsApp"
      >
        <span className="whatsapp-icon" aria-hidden="true">☏</span>
        <strong>WhatsApp</strong>
      </a>

      <footer className="footer">
        <a href="#home" className="footer-brand">
          SAMPAT STORES <span>संपत स्टोअर्स</span>
        </a>
        <p>१९७२ पासून आपल्या सेवेत · Serving generations since 1972</p>
        <p className="footer-location">{shopLocation}</p>
        <small>© {new Date().getFullYear()} Sampat Stores. All rights reserved.</small>
      </footer>
    </div>
  );
}

export default App;
