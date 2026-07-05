import { Link } from "react-router-dom";
import { FaLinkedinIn, FaGithub, FaEnvelope } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="footer glass-panel">
      <div className="container footer-grid">
        <div className="footer-brand-section">
          <Link to="/" className="footer-logo">
            <span className="logo-icon">L</span>
            <span className="brand-name">LuxeHaven</span>
          </Link>
          <p className="footer-desc">
            Discover bespoke luxury hotel experiences, elegant resorts, and secluded villas handpicked for your unique travel desires.
          </p>
          <div className="social-links">
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="social-icon-btn" aria-label="GitHub"><FaGithub /></a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="social-icon-btn" aria-label="LinkedIn"><FaLinkedinIn /></a>
            <a href="mailto:concierge@luxehaven.com" className="social-icon-btn" aria-label="Contact"><FaEnvelope /></a>
          </div>
        </div>

        <div className="footer-links-group">
          <h4 className="footer-title">Destinations</h4>
          <ul className="footer-links">
            <li><Link to="/explore?location=Maldives">Maldives Resorts</Link></li>
            <li><Link to="/explore?location=Zermatt">Swiss Ski Chalets</Link></li>
            <li><Link to="/explore?location=Tokyo">Tokyo Skyline</Link></li>
            <li><Link to="/explore?location=Paris">Parisian Suites</Link></li>
          </ul>
        </div>

        <div className="footer-links-group">
          <h4 className="footer-title">Support</h4>
          <ul className="footer-links">
            <li><a href="#">Help Center</a></li>
            <li><a href="#">Terms of Service</a></li>
            <li><a href="#">Privacy Policy</a></li>
            <li><a href="#">Refund Policy</a></li>
          </ul>
        </div>

        <div className="footer-links-group">
          <h4 className="footer-title">Contact Us</h4>
          <ul className="footer-links contact-info">
            <li>Email: concierge@luxehaven.com</li>
            <li>Phone: +1 (800) LUX-HAVEN</li>
            <li>Address: 500 Luxury Parkway, New York, NY 10001</li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom container">
        <p>&copy; {new Date().getFullYear()} LuxeHaven Hotels & Resorts. All rights reserved.</p>
        <p className="credit">Designed for unmatched premium comfort.</p>
      </div>

      <style>{`
        .footer {
          border-top: 1px solid var(--glass-border);
          padding: 4rem 0 2rem;
          margin-top: auto;
          border-radius: 0;
        }

        .footer-grid {
          display: grid;
          grid-template-columns: 2fr 1fr 1fr 1.5fr;
          gap: 3rem;
          margin-bottom: 3rem;
        }

        @media (max-width: 992px) {
          .footer-grid {
            grid-template-columns: 1fr 1fr;
            gap: 2.5rem;
          }
        }

        @media (max-width: 576px) {
          .footer-grid {
            grid-template-columns: 1fr;
            gap: 2rem;
          }
        }

        .footer-logo {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-weight: 700;
          font-size: 1.5rem;
          color: var(--text-main);
          margin-bottom: 1rem;
        }

        .footer-desc {
          margin-bottom: 1.5rem;
          max-width: 320px;
          line-height: 1.6;
        }

        .social-links {
          display: flex;
          gap: 0.75rem;
        }

        .social-icon-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 36px;
          height: 36px;
          border-radius: 50%;
          border: 1px solid var(--border-color);
          color: var(--text-main);
          transition: all 0.2s ease;
        }

        .social-icon-btn:hover {
          background-color: var(--accent-secondary);
          color: #fff;
          border-color: var(--accent-secondary);
          transform: translateY(-2px);
        }

        .footer-title {
          font-family: var(--font-sans);
          font-size: 0.95rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          margin-bottom: 1.25rem;
          color: var(--text-main);
        }

        .footer-links {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .footer-links a {
          color: var(--text-muted);
          transition: color 0.2s ease;
          font-size: 0.95rem;
        }

        .footer-links a:hover {
          color: var(--accent-secondary);
        }

        .contact-info li {
          color: var(--text-muted);
          font-size: 0.95rem;
          line-height: 1.5;
        }

        .footer-bottom {
          border-top: 1px solid var(--border-color);
          padding-top: 1.5rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-size: 0.85rem;
          color: var(--text-muted);
        }

        @media (max-width: 576px) {
          .footer-bottom {
            flex-direction: column;
            gap: 0.5rem;
            text-align: center;
          }
        }
      `}</style>
    </footer>
  );
}
