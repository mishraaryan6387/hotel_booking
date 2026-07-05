import { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { 
  IoChevronForwardOutline, IoPlayOutline, IoClose, IoStar, IoLocationOutline, 
  IoArrowBackOutline, IoArrowForwardOutline, IoMailOutline, IoSparklesOutline, 
  IoWalletOutline, IoWaterOutline, IoSnowOutline, IoBriefcaseOutline, IoCheckmarkCircleOutline 
} from "react-icons/io5";
import { FaCrown, FaSwimmingPool, FaShieldAlt, FaBolt, FaHeadphones } from "react-icons/fa";
import HotelCard from "../components/HotelCard";
import Loader from "../components/Loader";
import api from "../services/api";

const CATEGORIES = [
  { name: "All", icon: <IoSparklesOutline /> },
  { name: "Luxury", icon: <FaCrown /> },
  { name: "Budget", icon: <IoWalletOutline /> },
  { name: "Beach", icon: <IoWaterOutline /> },
  { name: "Mountain", icon: <IoSnowOutline /> },
  { name: "Business", icon: <IoBriefcaseOutline /> },
  { name: "Resort", icon: <FaSwimmingPool /> },
];

const POPULAR_DESTINATIONS = [
  { name: "Goa", image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=400&h=500&q=80", count: "8 Vetted Resorts" },
  { name: "Manali", image: "https://images.unsplash.com/photo-1548252610-acb857f38509?auto=format&fit=crop&w=400&h=500&q=80", count: "5 Luxury Chalets" },
  { name: "Delhi", image: "https://images.unsplash.com/photo-1587474260584-136574528ed5?auto=format&fit=crop&w=400&h=500&q=80", count: "12 Heritage Hotels" },
  { name: "Jaipur", image: "https://images.unsplash.com/photo-1477587458883-471a5ed942e5?auto=format&fit=crop&w=400&h=500&q=80", count: "7 Royal Haveli Stays" },
  { name: "Mumbai", image: "https://images.unsplash.com/photo-1566552881560-0be862a7c445?auto=format&fit=crop&w=400&h=500&q=80", count: "9 Skyline Suites" },
];

const TESTIMONIALS = [
  {
    quote: "The Velvet Coast Resort in Goa exceeded all imaginable standards. Suspended over water, we slept to the sound of soft lagoon tides and dined under the stars. Absolute luxury.",
    author: "Ananya Panday",
    role: "Travel Vlogger"
  },
  {
    quote: "Luxury Palace Hotel was the ultimate retreat. The heritage courtyard and the royal breakfast spread made our stay in Delhi feel like a royal dream. Truly exceptional.",
    author: "Vikram Malhotra",
    role: "Architect"
  },
  {
    quote: "Aura Peak was the ultimate snow sanctuary. After long ski sessions on the Gulmarg slopes, stepping into the private heated tub overlooking the mountains was breathtaking.",
    author: "Kabir Sen",
    role: "Photographer"
  }
];

export default function Home() {
  const navigate = useNavigate();
  const [hotelsList, setHotelsList] = useState([]);
  const [filteredHotels, setFilteredHotels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [demoOpen, setDemoOpen] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [scrollY, setScrollY] = useState(0);
  
  // Custom States
  const [activeCategory, setActiveCategory] = useState("All");
  const [testimonialIdx, setTestimonialIdx] = useState(0);
  const [emailInput, setEmailInput] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const heroRef = useRef(null);

  useEffect(() => {
    async function loadHotels() {
      try {
        const data = await api.getHotels();
        setHotelsList(data);
        setFilteredHotels(data.slice(0, 3)); // initial featured stays
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    loadHotels();
  }, []);

  // Filter based on category select
  useEffect(() => {
    if (activeCategory === "All") {
      setFilteredHotels(hotelsList.slice(0, 3));
    } else {
      const filtered = hotelsList.filter((h) => {
        if (activeCategory === "Luxury") return h.rating >= 4.9 && h.basePrice >= 5000;
        if (activeCategory === "Budget") return h.basePrice <= 4000;
        if (activeCategory === "Beach") return h.location.toLowerCase().includes("goa") || h.location.toLowerCase().includes("maldives");
        if (activeCategory === "Mountain") return h.location.toLowerCase().includes("gulmarg") || h.location.toLowerCase().includes("zermatt");
        if (activeCategory === "Business") return h.location.toLowerCase().includes("mumbai") || h.location.toLowerCase().includes("tokyo");
        if (activeCategory === "Resort") return h.type === "Resort";
        return true;
      });
      setFilteredHotels(filtered);
    }
  }, [activeCategory, hotelsList]);

  const handleMouseMove = (e) => {
    if (!heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    setMousePosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleDestinationClick = (name) => {
    navigate(`/explore?location=${name}`);
  };

  const handleSubscribeSubmit = (e) => {
    e.preventDefault();
    if (emailInput.trim()) {
      setSubscribed(true);
      setEmailInput("");
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  const nextTestimonial = () => {
    setTestimonialIdx((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const prevTestimonial = () => {
    setTestimonialIdx((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  return (
    <div className="home-page animate-fade">
      {/* Huge Hero Container */}
      <section
        ref={heroRef}
        onMouseMove={handleMouseMove}
        className="huge-hero"
        style={{
          "--mouse-x": `${mousePosition.x}px`,
          "--mouse-y": `${mousePosition.y}px`,
        }}
      >
        <div className="mouse-glow"></div>

        {/* Animated Background Blobs */}
        <div className="animated-blob blob-1"></div>
        <div className="animated-blob blob-2"></div>
        <div className="animated-blob blob-3"></div>

        <div className="container hero-grid-wrapper">
          {/* Left Text Column */}
          <div
            className="hero-text-col"
            style={{
              transform: `translateY(${scrollY * 0.15}px)`,
              opacity: Math.max(1 - scrollY / 600, 0),
            }}
          >
            <span className="welcome-label">✦ WELCOME TO LUXEHAVEN</span>
            
            <h1 className="hero-heading-title">
              Luxury Hotels<br />
              For Every <span className="gradient-text">Journey</span>
            </h1>

            <p className="hero-subtext">
              Find premium hotels around the world with beautiful experiences.
            </p>

            <div className="hero-action-buttons">
              <Link to="/explore" className="btn btn-primary btn-hero-explore">
                Explore Hotels
              </Link>
              <button onClick={() => setDemoOpen(true)} className="btn btn-secondary btn-hero-demo">
                <IoPlayOutline size={20} />
                <span>Watch Demo</span>
              </button>
            </div>

            {/* Statistics Injections */}
            <div className="hero-stats-row">
              <div className="hero-stat-item">
                <span className="hero-stat-num">150+</span>
                <span className="hero-stat-label">Hotels</span>
              </div>
              <div className="hero-stat-divider"></div>
              <div className="hero-stat-item">
                <span className="hero-stat-num">50+</span>
                <span className="hero-stat-label">Cities</span>
              </div>
              <div className="hero-stat-divider"></div>
              <div className="hero-stat-item">
                <span className="hero-stat-num">4.9★</span>
                <span className="hero-stat-label">Average Rating</span>
              </div>
            </div>
          </div>

          {/* Right Column: Floating Glass Cards */}
          <div
            className="hero-cards-col"
            style={{
              transform: `translateY(${-scrollY * 0.1}px)`,
            }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="floating-glass-card card-top"
            >
              <img
                src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=400&h=250&q=80"
                alt="Delhi Luxury Palace"
                className="preview-img"
              />
              <div className="preview-card-info">
                <div className="preview-header-row">
                  <span className="city-tag">Delhi, India</span>
                  <div className="rating-tag">
                    <IoStar className="star-gold" />
                    <span>5.0</span>
                  </div>
                </div>
                <h4>Luxury Palace Hotel</h4>
                <div className="price-tag-row">
                  <span className="price-label-text">From</span>
                  <span className="price-val-text">₹2500 <span>/night</span></span>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="floating-glass-card card-bottom"
            >
              <img
                src="https://images.unsplash.com/photo-1506929562872-bb421503ef21?auto=format&fit=crop&w=400&h=250&q=80"
                alt="Lake Pichola Palace"
                className="preview-img"
              />
              <div className="preview-card-info">
                <div className="preview-header-row">
                  <span className="city-tag">Udaipur, India</span>
                  <div className="rating-tag">
                    <IoStar className="star-gold" />
                    <span>4.9</span>
                  </div>
                </div>
                <h4>Lake Heritage Sanctuary</h4>
                <div className="price-tag-row">
                  <span className="price-label-text">From</span>
                  <span className="price-val-text">₹12000 <span>/night</span></span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Trusted By Grid */}
      <section className="trusted-section container">
        <div className="trusted-wrapper glass-panel">
          <span className="trusted-title">TRUSTED BY WORLD CONCIERGES</span>
          <div className="stars-row">
            <IoStar />
            <IoStar />
            <IoStar />
            <IoStar />
            <IoStar />
            <span className="trusted-rating-num">5.0 / 5.0 Rating</span>
          </div>
          <div className="trusted-brands">
            <span className="brand-logo-text">VOGUE</span>
            <span className="brand-logo-text">TRAVELER</span>
            <span className="brand-logo-text">FORBES</span>
            <span className="brand-logo-text">ELEGANT</span>
          </div>
        </div>
      </section>

      {/* Category Inclusions Bar */}
      <section className="categories-section container">
        <div className="categories-header">
          <span className="section-subtitle">ACCELERATE EXPLORATION</span>
          <h2 className="section-title">Select Travel Style</h2>
        </div>
        <div className="categories-scroller">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.name}
              onClick={() => setActiveCategory(cat.name)}
              className={`category-pill-btn glass-panel ${activeCategory === cat.name ? "category-active-pill" : ""}`}
            >
              <span className="category-icon">{cat.icon}</span>
              <span className="category-name">{cat.name}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Featured Properties Grid */}
      <section className="featured-section container">
        <div className="section-header">
          <div className="header-text-group">
            <span className="section-subtitle">CURATED ACCOMMODATION</span>
            <h2 className="section-title">Featured Stays</h2>
          </div>
          <Link to="/explore" className="btn btn-secondary btn-view-all">
            <span>Explore All Stays</span>
            <IoChevronForwardOutline size={16} />
          </Link>
        </div>

        {loading ? (
          <Loader size={40} />
        ) : (
          <div className="featured-grid">
            {filteredHotels.length === 0 ? (
              <p className="no-feature-notes">No matching properties under this travel category.</p>
            ) : (
              filteredHotels.map((hotel) => (
                <HotelCard key={hotel.id} hotel={hotel} />
              ))
            )}
          </div>
        )}
      </section>

      {/* Popular Destinations Cards */}
      <section className="destinations-section container">
        <div className="section-header-centered">
          <span className="section-subtitle">TOP PICKED LOCALES</span>
          <h2 className="section-title">Popular Destinations</h2>
          <p className="destinations-desc">
            Vibrant cities, sunny coastlines, and alpine ski valleys. Check out the most sought-after cities.
          </p>
        </div>

        <div className="destinations-grid">
          {POPULAR_DESTINATIONS.map((dest, idx) => (
            <motion.div
              key={dest.name}
              onClick={() => handleDestinationClick(dest.name)}
              className="destination-large-card glass-panel"
              whileHover={{ y: -10 }}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08, duration: 0.5 }}
            >
              <img src={dest.image} alt={dest.name} className="dest-bg-img" />
              <div className="dest-card-overlay"></div>
              <div className="dest-content">
                <h3>{dest.name}</h3>
                <span className="dest-count-tag">{dest.count}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="why-us-section container" id="about-section">
        <div className="section-header-centered">
          <span className="section-subtitle">OUR VALUES</span>
          <h2 className="section-title">Why Choose LuxeHaven</h2>
        </div>

        <div className="why-us-grid">
          <div className="why-us-card glass-panel">
            <div className="why-icon-bubble"><FaBolt /></div>
            <h3>Fast Booking</h3>
            <p>Confirm your luxury suite reservation in under 60 seconds with zero manual paperwork and instant digital booking reference generated.</p>
          </div>

          <div className="why-us-card glass-panel">
            <div className="why-icon-bubble"><FaShieldAlt /></div>
            <h3>Verified Hotels</h3>
            <p>Every single listing is hand-verified through our rigorous 150-point program to ensure design, hygiene, and hospitality integrity.</p>
          </div>

          <div className="why-us-card glass-panel">
            <div className="why-icon-bubble"><FaHeadphones /></div>
            <h3>24x7 Support</h3>
            <p>Direct, immediate access to our specialized concierge desk via phone or email for airport transfers, special dinners, and tours.</p>
          </div>
        </div>
      </section>

      {/* Testimonials sliding carousel */}
      <section className="testimonials-section container">
        <div className="section-header-centered">
          <span className="section-subtitle">GUEST EXPERIENCES</span>
          <h2 className="section-title">Sentiment From Our Guests</h2>
        </div>

        <div className="carousel-container">
          <button onClick={prevTestimonial} className="carousel-btn btn-prev" aria-label="Previous Testimonial">
            <IoArrowBackOutline size={20} />
          </button>

          <div className="testimonial-slide-wrapper">
            <AnimatePresence mode="wait">
              <motion.div
                key={testimonialIdx}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.4 }}
                className="testimonial-glass-card glass-panel"
              >
                <p className="testimonial-quote-text">
                  "{TESTIMONIALS[testimonialIdx].quote}"
                </p>
                <div className="testimonial-author-block">
                  <span className="t-name">{TESTIMONIALS[testimonialIdx].author}</span>
                  <span className="t-role">{TESTIMONIALS[testimonialIdx].role}</span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <button onClick={nextTestimonial} className="carousel-btn btn-next" aria-label="Next Testimonial">
            <IoArrowForwardOutline size={20} />
          </button>
        </div>
      </section>

      {/* Newsletter Glass Section */}
      <section className="newsletter-section container" id="contact-section">
        <div className="newsletter-card glass-panel">
          <div className="newsletter-text">
            <h2>Join the Inner Circle</h2>
            <p>Subscribe to receive curated luxury travel deal packages, design guides, and private resort rates directly in your inbox.</p>
          </div>

          <form onSubmit={handleSubscribeSubmit} className="newsletter-form">
            <div className="newsletter-input-wrapper">
              <IoMailOutline className="mail-input-icon" />
              <input
                type="email"
                required
                placeholder="Enter your email address..."
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                className="newsletter-email-input"
              />
            </div>
            <button type="submit" className="btn btn-primary btn-subscribe">
              Subscribe
            </button>
          </form>

          <AnimatePresence>
            {subscribed && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="subscription-success"
              >
                <IoCheckmarkCircleOutline size={20} />
                <span>Subscription Confirmed! Welcome to LuxeHaven.</span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* Video Demo Modal */}
      <AnimatePresence>
        {demoOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="video-modal-overlay"
            onClick={() => setDemoOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="video-modal-box glass-panel"
              onClick={(e) => e.stopPropagation()}
            >
              <button className="close-modal-btn" onClick={() => setDemoOpen(false)}>
                <IoClose size={24} />
              </button>
              
              <div className="video-player-mock">
                <div className="pulse-play-ring">
                  <IoPlayOutline size={48} className="pulse-play-icon" />
                </div>
                <img
                  src="https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&w=1000&h=600&q=80"
                  alt="Video Thumbnail"
                  className="mock-video-thumbnail"
                />
                <div className="video-overlay-text">
                  <h3>LuxeHaven Experience Tour</h3>
                  <p>A cinematic tour through our luxury properties globally.</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        .home-page {
          padding-bottom: 5rem;
          background-color: var(--bg);
          position: relative;
          overflow: hidden;
        }

        /* Huge Hero Styles */
        .huge-hero {
          position: relative;
          min-height: 95vh;
          display: flex;
          align-items: center;
          background: #020202;
          overflow: hidden;
          padding: 8rem 0 4rem;
          border-bottom: 1px solid var(--border-color);
        }

        /* Radial Mouse Glow */
        .mouse-glow {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          pointer-events: none;
          background: radial-gradient(
            600px circle at var(--mouse-x, 0px) var(--mouse-y, 0px),
            rgba(107, 92, 255, 0.12),
            transparent 45%
          );
          z-index: 1;
        }

        /* Background Blobs */
        .animated-blob {
          position: absolute;
          border-radius: 50%;
          filter: blur(120px);
          opacity: 0.22;
          pointer-events: none;
          z-index: 0;
        }

        .blob-1 {
          width: 400px;
          height: 400px;
          background-color: var(--accent-secondary);
          top: 10%;
          left: -10%;
          animation: floatBlob 25s infinite alternate ease-in-out;
        }

        .blob-2 {
          width: 500px;
          height: 500px;
          background-color: var(--accent);
          bottom: 10%;
          right: -10%;
          animation: floatBlob 30s infinite alternate-reverse ease-in-out;
        }

        .blob-3 {
          width: 300px;
          height: 300px;
          background-color: #0d9488;
          top: 40%;
          left: 45%;
          animation: floatBlob 20s infinite alternate ease-in-out;
        }

        @keyframes floatBlob {
          0% { transform: translate(0px, 0px) scale(1); }
          50% { transform: translate(40px, -60px) scale(1.1); }
          100% { transform: translate(-20px, 30px) scale(0.9); }
        }

        .hero-grid-wrapper {
          display: grid;
          grid-template-columns: 1.2fr 1fr;
          gap: 4rem;
          align-items: center;
          position: relative;
          z-index: 2;
        }

        .hero-text-col {
          text-align: left;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 1.5rem;
        }

        .welcome-label {
          font-size: 0.85rem;
          font-weight: 800;
          letter-spacing: 0.15em;
          color: var(--accent);
          font-family: var(--font-number);
        }

        .hero-heading-title {
          font-size: 4.5rem;
          line-height: 1.1;
          letter-spacing: -0.03em;
        }

        .hero-subtext {
          font-size: 1.25rem;
          color: var(--text-muted);
          line-height: 1.6;
          max-width: 550px;
        }

        .hero-action-buttons {
          display: flex;
          gap: 1rem;
          margin-top: 0.5rem;
          width: 100%;
        }

        .btn-hero-explore {
          height: 52px;
          padding: 0 2rem;
        }

        .btn-hero-demo {
          height: 52px;
          padding: 0 1.75rem;
        }

        /* Hero Stats block */
        .hero-stats-row {
          display: flex;
          align-items: center;
          gap: 2rem;
          margin-top: 1.5rem;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid var(--border-color);
          padding: 1.25rem 2rem;
          border-radius: var(--radius);
          backdrop-filter: blur(var(--blur));
        }

        .hero-stat-item {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          text-align: left;
        }

        .hero-stat-num {
          font-family: var(--font-number);
          font-size: 1.75rem;
          font-weight: 800;
          color: var(--accent);
          line-height: 1.1;
        }

        .hero-stat-label {
          font-size: 0.8rem;
          font-weight: 700;
          color: var(--text-muted);
          text-transform: uppercase;
          margin-top: 2px;
        }

        .hero-stat-divider {
          width: 1px;
          height: 35px;
          background-color: var(--border-color);
        }

        /* Floating Preview Cards Col */
        .hero-cards-col {
          position: relative;
          height: 500px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .floating-glass-card {
          position: absolute;
          width: 320px;
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid var(--border-color);
          backdrop-filter: blur(var(--blur));
          -webkit-backdrop-filter: blur(var(--blur));
          border-radius: var(--radius);
          padding: 1rem;
          box-shadow: 0 30px 60px rgba(0, 0, 0, 0.6);
          overflow: hidden;
          transition: all 0.4s cubic-bezier(0.25, 0.8, 0.25, 1);
        }

        .floating-glass-card:hover {
          transform: translateY(-12px) scale(1.02);
          box-shadow: 0 40px 80px rgba(255, 140, 56, 0.15);
          border-color: rgba(255, 140, 56, 0.4);
        }

        .card-top {
          top: 5%;
          left: 5%;
          z-index: 3;
          animation: floatCard1 8s infinite ease-in-out;
        }

        .card-bottom {
          bottom: 5%;
          right: 5%;
          z-index: 2;
          animation: floatCard2 9s infinite ease-in-out;
        }

        @keyframes floatCard1 {
          0% { transform: translateY(0px) rotate(-1deg); }
          50% { transform: translateY(-15px) rotate(1deg); }
          100% { transform: translateY(0px) rotate(-1deg); }
        }

        @keyframes floatCard2 {
          0% { transform: translateY(0px) rotate(1deg); }
          50% { transform: translateY(15px) rotate(-1deg); }
          100% { transform: translateY(0px) rotate(1deg); }
        }

        .preview-img {
          width: 100%;
          height: 160px;
          border-radius: calc(var(--radius) * 0.7);
          object-fit: cover;
          margin-bottom: 1rem;
        }

        .preview-card-info {
          text-align: left;
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .preview-header-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .city-tag {
          font-size: 0.75rem;
          color: var(--text-muted);
          font-weight: 700;
        }

        .rating-tag {
          display: flex;
          align-items: center;
          gap: 0.25rem;
          font-size: 0.85rem;
        }

        .star-gold {
          color: var(--accent);
        }

        .floating-glass-card h4 {
          font-family: var(--font-sans);
          font-size: 1.1rem;
          font-weight: 700;
        }

        .price-tag-row {
          display: flex;
          justify-content: space-between;
          align-items: baseline;
          border-top: 1px solid rgba(255, 255, 255, 0.05);
          padding-top: 0.75rem;
          margin-top: 0.25rem;
        }

        .price-label-text {
          font-size: 0.7rem;
          text-transform: uppercase;
          color: var(--text-muted);
          font-weight: 700;
        }

        .price-val-text {
          font-size: 1.25rem;
          font-weight: 800;
          color: var(--accent);
        }

        .price-val-text span {
          font-size: 0.75rem;
          color: var(--text-muted);
          font-weight: 500;
        }

        /* Trusted by styling */
        .trusted-section {
          margin-top: -3.5rem;
          position: relative;
          z-index: 10;
        }

        .trusted-wrapper {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.75rem;
          padding: 2rem;
          background: rgba(255,255,255,0.03);
          border-color: rgba(255,255,255,0.05);
        }

        .trusted-title {
          font-size: 0.75rem;
          font-weight: 800;
          color: var(--accent);
          letter-spacing: 0.15em;
          font-family: var(--font-number);
        }

        .stars-row {
          display: flex;
          align-items: center;
          gap: 0.25rem;
          color: var(--accent);
          font-size: 0.95rem;
        }

        .trusted-rating-num {
          margin-left: 0.5rem;
          color: var(--text-main);
          font-size: 0.85rem;
        }

        .trusted-brands {
          display: flex;
          justify-content: center;
          flex-wrap: wrap;
          gap: 4rem;
          margin-top: 0.75rem;
        }

        .brand-logo-text {
          font-size: 1.1rem;
          font-weight: 900;
          letter-spacing: 0.15em;
          color: var(--text-muted);
          opacity: 0.6;
        }

        /* Categories Section */
        .categories-section {
          margin-top: 6rem;
          text-align: left;
        }

        .categories-header {
          margin-bottom: 1.5rem;
        }

        .categories-scroller {
          display: flex;
          gap: 1rem;
          overflow-x: auto;
          padding-bottom: 0.5rem;
        }

        .categories-scroller::-webkit-scrollbar {
          height: 5px;
        }

        .category-pill-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.75rem 1.5rem;
          border-radius: var(--radius);
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid var(--border-color);
          color: var(--text-muted);
          font-weight: 700;
          font-size: 0.9rem;
          cursor: pointer;
          transition: all 0.2s ease;
          flex-shrink: 0;
        }

        .category-pill-btn:hover {
          color: var(--text-main);
          border-color: var(--accent);
          background: rgba(255, 255, 255, 0.05);
        }

        .category-active-pill {
          background-color: var(--accent) !important;
          color: #000000 !important;
          border-color: var(--accent) !important;
        }

        .category-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.05rem;
        }

        /* Featured Collection block */
        .featured-section {
          margin: 6rem auto;
        }

        .section-header {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          margin-bottom: 3rem;
          text-align: left;
        }

        .section-subtitle {
          font-size: 0.8rem;
          font-weight: 800;
          letter-spacing: 0.12em;
          color: var(--accent);
          font-family: var(--font-number);
          display: inline-block;
          margin-bottom: 0.5rem;
        }

        .section-title {
          font-size: 2.5rem;
        }

        .btn-view-all {
          height: 48px;
          padding: 0 1.5rem;
        }

        .featured-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 2rem;
        }

        .no-feature-notes {
          grid-column: span 3;
          padding: 3rem;
          text-align: center;
          color: var(--text-muted);
          font-weight: 600;
        }

        /* Popular Destinations */
        .destinations-section {
          margin: 6rem auto;
        }

        .section-header-centered {
          text-align: center;
          max-width: 600px;
          margin: 0 auto 3.5rem;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .destinations-desc {
          margin-top: 1rem;
        }

        .destinations-grid {
          display: grid;
          grid-template-columns: repeat(5, 1fr);
          gap: 1.25rem;
        }

        @media (max-width: 1024px) {
          .destinations-grid {
            grid-template-columns: repeat(3, 1fr);
          }
        }

        @media (max-width: 768px) {
          .destinations-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 480px) {
          .destinations-grid {
            grid-template-columns: 1fr;
          }
        }

        .destination-large-card {
          position: relative;
          height: 320px;
          border-radius: var(--radius);
          overflow: hidden;
          cursor: pointer;
          border: 1px solid var(--border-color);
          box-shadow: var(--shadow);
        }

        .dest-bg-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.5s ease;
        }

        .destination-large-card:hover .dest-bg-img {
          transform: scale(1.08);
        }

        .dest-card-overlay {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.3) 50%, rgba(0,0,0,0) 100%);
          z-index: 1;
        }

        .dest-content {
          position: absolute;
          bottom: 1.5rem;
          left: 1.25rem;
          right: 1.25rem;
          z-index: 2;
          text-align: left;
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
        }

        .dest-content h3 {
          font-family: var(--font-sans);
          font-size: 1.35rem;
          font-weight: 800;
          color: #ffffff;
        }

        .dest-count-tag {
          font-size: 0.75rem;
          color: rgba(255,255,255,0.7);
          font-weight: 600;
        }

        /* Why Choose Us */
        .why-us-section {
          margin: 6rem auto;
        }

        .why-us-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 2rem;
        }

        @media (max-width: 992px) {
          .why-us-grid {
            grid-template-columns: 1fr;
          }
        }

        .why-us-card {
          padding: 3rem 2rem;
          border-radius: var(--radius);
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1.25rem;
          background: rgba(255,255,255,0.02);
          border-color: rgba(255,255,255,0.04);
        }

        .why-icon-bubble {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 60px;
          height: 60px;
          border-radius: 50%;
          background-color: rgba(107, 92, 255, 0.1);
          color: var(--accent-secondary);
          font-size: 1.35rem;
          border: 1px solid rgba(107, 92, 255, 0.15);
        }

        .why-us-card h3 {
          font-family: var(--font-sans);
          font-weight: 800;
          font-size: 1.35rem;
        }

        .why-us-card p {
          font-size: 0.95rem;
          line-height: 1.6;
        }

        /* Testimonials sliding carousel */
        .testimonials-section {
          margin: 6rem auto;
        }

        .carousel-container {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 2rem;
          max-width: 800px;
          margin: 0 auto;
        }

        .carousel-btn {
          background: rgba(255,255,255,0.04);
          border: 1px solid var(--border-color);
          width: 44px;
          height: 44px;
          border-radius: 50%;
          color: var(--text-main);
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.2s ease;
          flex-shrink: 0;
        }

        .carousel-btn:hover {
          background-color: var(--accent);
          color: #000;
          border-color: var(--accent);
          transform: scale(1.05);
        }

        .testimonial-slide-wrapper {
          flex: 1;
          min-height: 250px;
          display: flex;
          align-items: center;
        }

        .testimonial-glass-card {
          width: 100%;
          padding: 3rem;
          text-align: left;
          background: rgba(255,255,255,0.03);
          border-color: rgba(255,255,255,0.05);
          display: flex;
          flex-direction: column;
          gap: 1.75rem;
        }

        .testimonial-quote-text {
          font-family: var(--font-serif);
          font-size: 1.35rem;
          font-weight: 500;
          line-height: 1.6;
          color: #ffffff;
          font-style: italic;
        }

        .testimonial-author-block {
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
        }

        .t-name {
          font-weight: 800;
          font-size: 1rem;
          color: var(--accent);
        }

        .t-role {
          font-size: 0.8rem;
          color: var(--text-muted);
          font-weight: 700;
          text-transform: uppercase;
        }

        @media (max-width: 576px) {
          .carousel-container {
            flex-direction: column;
            gap: 1rem;
          }
          .testimonial-glass-card {
            padding: 2rem 1.5rem;
          }
        }

        /* Newsletter glass section */
        .newsletter-section {
          margin: 6rem auto 8rem;
        }

        .newsletter-card {
          display: grid;
          grid-template-columns: 1.2fr 1fr;
          padding: 4rem;
          gap: 3rem;
          align-items: center;
          background: rgba(255,255,255,0.02);
          border-color: rgba(255,255,255,0.04);
          position: relative;
        }

        @media (max-width: 992px) {
          .newsletter-card {
            grid-template-columns: 1fr;
            padding: 3rem;
            gap: 2rem;
          }
        }

        .newsletter-text {
          text-align: left;
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .newsletter-text h2 {
          font-size: 2.25rem;
        }

        .newsletter-text p {
          font-size: 1.05rem;
        }

        .newsletter-form {
          display: flex;
          gap: 1rem;
          width: 100%;
        }

        @media (max-width: 576px) {
          .newsletter-form {
            flex-direction: column;
          }
        }

        .newsletter-input-wrapper {
          position: relative;
          display: flex;
          align-items: center;
          flex: 1;
        }

        .mail-input-icon {
          position: absolute;
          left: 14px;
          color: var(--text-muted);
        }

        .newsletter-email-input {
          width: 100%;
          height: 48px;
          padding: 0.5rem 1rem 0.5rem 2.75rem;
          border-radius: var(--radius);
          background-color: rgba(255,255,255,0.03);
          border: 1px solid var(--border-color);
          color: #ffffff;
          font-family: var(--font-sans);
          font-size: 0.95rem;
          outline: none;
          transition: all 0.25s ease;
        }

        .newsletter-email-input:focus {
          border-color: var(--accent);
          background-color: rgba(255,255,255,0.05);
        }

        .btn-subscribe {
          height: 48px;
          padding: 0 2rem;
          flex-shrink: 0;
        }

        .subscription-success {
          position: absolute;
          bottom: 1rem;
          left: 4rem;
          display: flex;
          align-items: center;
          gap: 0.5rem;
          color: #10b981;
          font-size: 0.85rem;
          font-weight: 700;
        }

        @media (max-width: 992px) {
          .subscription-success {
            position: static;
            margin-top: 1rem;
          }
        }

        /* Watch Demo Modal CSS */
        .video-modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          width: 100vw;
          height: 100vh;
          background: rgba(0,0,0,0.85);
          backdrop-filter: blur(10px);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1000;
        }

        .video-modal-box {
          max-width: 900px;
          width: 100%;
          padding: 1rem;
          position: relative;
          background: rgba(255,255,255,0.05);
          border-color: rgba(255,255,255,0.08);
          box-shadow: 0 40px 100px rgba(0,0,0,0.8);
        }

        .close-modal-btn {
          position: absolute;
          top: -3.5rem;
          right: 0;
          background: transparent;
          border: none;
          color: #ffffff;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          width: 44px;
          height: 44px;
          border-radius: 50%;
          background-color: rgba(255,255,255,0.08);
          border: 1px solid rgba(255,255,255,0.1);
          transition: all 0.2s ease;
        }

        .close-modal-btn:hover {
          background-color: #ef4444;
          border-color: #ef4444;
          transform: rotate(90deg);
        }

        .video-player-mock {
          width: 100%;
          height: 500px;
          border-radius: calc(var(--radius) * 0.7);
          overflow: hidden;
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .mock-video-thumbnail {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .pulse-play-ring {
          position: absolute;
          z-index: 10;
          width: 96px;
          height: 96px;
          border-radius: 50%;
          background-color: var(--accent);
          color: #000;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          box-shadow: 0 10px 30px rgba(255, 140, 56, 0.4);
          animation: pulseRing 2s infinite ease-in-out;
        }

        .pulse-play-icon {
          margin-left: 4px;
        }

        @keyframes pulseRing {
          0% { transform: scale(1); box-shadow: 0 0 0 0 rgba(255, 140, 56, 0.5); }
          70% { transform: scale(1.05); box-shadow: 0 0 0 20px rgba(255, 140, 56, 0); }
          100% { transform: scale(1); box-shadow: 0 0 0 0 rgba(255, 140, 56, 0); }
        }

        .video-overlay-text {
          position: absolute;
          bottom: 2rem;
          left: 2.5rem;
          text-align: left;
          z-index: 5;
        }

        .video-overlay-text h3 {
          font-size: 1.75rem;
          color: #ffffff;
        }

        .video-overlay-text p {
          color: rgba(255,255,255,0.8);
          font-size: 0.95rem;
        }

        /* Adaptive responsiveness */
        @media (max-width: 992px) {
          .hero-grid-wrapper {
            grid-template-columns: 1fr;
            gap: 3rem;
          }

          .hero-text-col {
            align-items: center;
            text-align: center;
          }

          .hero-heading-title {
            font-size: 3.5rem;
          }

          .hero-subtext {
            max-width: 100%;
          }

          .hero-action-buttons {
            justify-content: center;
          }

          .hero-cards-col {
            height: 400px;
          }

          .floating-glass-card {
            width: 280px;
          }
        }

        @media (max-width: 768px) {
          .hero-heading-title {
            font-size: 2.75rem;
          }

          .featured-grid {
            grid-template-columns: 1fr;
          }

          .trusted-brands {
            gap: 2rem;
          }
        }

        @media (max-width: 576px) {
          .hero-action-buttons {
            flex-direction: column;
            width: 100%;
          }

          .btn-hero-explore, .btn-hero-demo {
            width: 100%;
          }

          .floating-glass-card {
            position: relative;
            left: 0 !important;
            top: 0 !important;
            bottom: 0 !important;
            right: 0 !important;
            width: 100%;
            margin-bottom: 1.5rem;
            animation: none !important;
          }

          .hero-cards-col {
            flex-direction: column;
            height: auto;
            gap: 1rem;
          }
        }
      `}</style>
    </div>
  );
}
