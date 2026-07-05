import { useState, useEffect } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { IoMoonOutline, IoSunnyOutline, IoMenu, IoClose, IoSearchOutline } from "react-icons/io5";

export default function Navbar() {
  const navigate = useNavigate();
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "light");
  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    localStorage.setItem("theme", theme);
  }, [theme]);

  // Track scroll position to transition header transparency
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  const navLinkClass = ({ isActive }) =>
    `nav-link ${isActive ? "active-link" : ""}`;

  return (
    <header className={`sticky-header ${isScrolled ? "scrolled-nav glass-panel" : "transparent-nav"}`}>
      <div className="navbar-container container">
        {/* Brand Logo */}
        <Link to="/" className="brand-logo" onClick={() => setMenuOpen(false)}>
          <span className="logo-icon">L</span>
          <span className="brand-name">LuxeHaven</span>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="nav-desktop">
          <NavLink to="/" end className={navLinkClass}>
            Home
          </NavLink>
          <NavLink to="/explore" end className={navLinkClass}>
            Hotels
          </NavLink>
          <NavLink to="/explore?sortBy=rating" className={({ isActive }) => `nav-link ${isActive ? "active-link" : ""}`}>
            Popular
          </NavLink>
          <a href="#about" className="nav-link" onClick={(e) => {
            e.preventDefault();
            document.getElementById("about-section")?.scrollIntoView({ behavior: "smooth" });
          }}>
            About
          </a>
        </nav>

        {/* Action Controls */}
        <div className="nav-actions">
          {/* Quick Search Trigger */}
          <button
            onClick={() => navigate("/explore")}
            className="icon-btn search-nav-btn"
            aria-label="Search"
          >
            <IoSearchOutline size={20} />
          </button>

          {/* Theme Toggler */}
          <button
            onClick={toggleTheme}
            className="icon-btn theme-toggle"
            aria-label="Toggle theme"
          >
            {theme === "light" ? <IoMoonOutline size={20} /> : <IoSunnyOutline size={20} />}
          </button>
          
          {/* Profile Avater Bubble */}
          <Link to="/bookings" className="profile-bubble" aria-label="My Bookings Dashboard">
            <span className="profile-initials">JD</span>
          </Link>

          {/* Mobile Menu Toggler */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="icon-btn menu-toggle"
            aria-label="Toggle menu"
          >
            {menuOpen ? <IoClose size={24} /> : <IoMenu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer (always retains glass background) */}
      {menuOpen && (
        <div className="mobile-drawer glass-panel animate-fade">
          <nav className="mobile-nav">
            <NavLink
              to="/"
              end
              className={navLinkClass}
              onClick={() => setMenuOpen(false)}
            >
              Home
            </NavLink>
            <NavLink
              to="/explore"
              className={navLinkClass}
              onClick={() => setMenuOpen(false)}
            >
              Hotels
            </NavLink>
            <NavLink
              to="/explore?sortBy=rating"
              className={navLinkClass}
              onClick={() => setMenuOpen(false)}
            >
              Popular
            </NavLink>
            <a
              href="#about"
              className="nav-link"
              onClick={(e) => {
                e.preventDefault();
                setMenuOpen(false);
                document.getElementById("about-section")?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              About
            </a>
          </nav>
        </div>
      )}

      <style>{`
        .sticky-header {
          position: fixed;
          top: 0;
          left: 0;
          width: 100vw;
          z-index: 100;
          border-radius: 0;
          border: none;
          background: transparent;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .scrolled-nav {
          background: var(--card-bg);
          backdrop-filter: blur(var(--blur));
          -webkit-backdrop-filter: blur(var(--blur));
          border-bottom: 1px solid var(--border-color);
        }

        .transparent-nav {
          padding-top: 0.5rem;
          background: transparent;
          border-bottom: 1px solid transparent;
        }

        .navbar-container {
          display: flex;
          align-items: center;
          justify-content: space-between;
          height: 70px;
        }

        .brand-logo {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-weight: 700;
          font-size: 1.5rem;
          color: var(--text-main);
        }

        .logo-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(135deg, var(--accent) 0%, var(--accent-secondary) 100%);
          color: #000;
          width: 32px;
          height: 32px;
          border-radius: 8px;
          font-family: var(--font-serif);
          font-weight: 900;
          font-size: 1.2rem;
        }

        .brand-name {
          font-family: var(--font-serif);
          letter-spacing: -0.02em;
          font-weight: 800;
        }

        .nav-desktop {
          display: flex;
          align-items: center;
          gap: 2.25rem;
        }

        @media (max-width: 768px) {
          .nav-desktop {
            display: none;
          }
        }

        .nav-link {
          font-weight: 600;
          font-size: 0.95rem;
          color: var(--text-muted);
          position: relative;
          padding: 0.5rem 0;
          transition: color 0.2s ease;
        }

        .nav-link:hover {
          color: var(--text-main);
        }

        .active-link {
          color: var(--accent) !important;
          font-weight: 700;
        }

        .active-link::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          width: 100%;
          height: 2.5px;
          background-color: var(--accent);
          border-radius: 2px;
        }

        .nav-actions {
          display: flex;
          align-items: center;
          gap: 0.85rem;
        }

        .icon-btn {
          background: transparent;
          border: none;
          color: var(--text-main);
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          width: 40px;
          height: 40px;
          border-radius: 50%;
          border: 1px solid var(--border-color);
          transition: all 0.2s ease;
        }

        .icon-btn:hover {
          background-color: rgba(255, 255, 255, 0.08);
          transform: scale(1.05);
          border-color: var(--text-main);
        }

        /* Profile Avater Bubble */
        .profile-bubble {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background: linear-gradient(135deg, var(--accent-secondary) 0%, var(--accent) 100%);
          color: #fff;
          font-family: var(--font-number);
          font-size: 0.85rem;
          font-weight: 700;
          cursor: pointer;
          box-shadow: 0 4px 10px rgba(107, 92, 255, 0.25);
          transition: transform 0.2s ease;
          border: 1px solid rgba(255,255,255,0.1);
        }

        .profile-bubble:hover {
          transform: scale(1.08);
          box-shadow: 0 6px 14px rgba(107, 92, 255, 0.35);
        }

        .menu-toggle {
          display: none;
        }

        @media (max-width: 768px) {
          .menu-toggle {
            display: flex;
          }
        }

        .mobile-drawer {
          position: absolute;
          top: 70px;
          left: 0;
          width: 100%;
          border-radius: 0 0 24px 24px;
          border-top: none;
          padding: 2rem 1.5rem;
          border-bottom: 1px solid var(--border-color);
        }

        .mobile-nav {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
          text-align: left;
        }

        .mobile-nav .nav-link {
          font-size: 1.15rem;
          padding: 0.25rem 0;
        }
      `}</style>
    </header>
  );
}
