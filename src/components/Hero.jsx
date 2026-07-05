import { motion } from "framer-motion";
import SearchBar from "./SearchBar";

export default function Hero() {
  return (
    <section className="hero-section">
      <div className="hero-bg-overlay"></div>
      
      <div className="hero-content container">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="hero-header-text"
        >
          <span className="hero-subtitle">WELCOME TO LUXEHAVEN</span>
          <h1 className="hero-title">
            Discover Luxury <span className="gradient-text">Reimagined</span>
          </h1>
          <p className="hero-desc">
            Bespoke stays, private sandbanks, and snow-capped peaks. Handpicked accommodations designed for travelers seeking pure distinction.
          </p>
        </motion.div>

        <div className="hero-search-wrapper">
          <SearchBar />
        </div>
      </div>

      <style>{`
        .hero-section {
          position: relative;
          min-height: 80vh;
          display: flex;
          align-items: center;
          justify-content: center;
          background-image: url('https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&w=1600&h=900&q=80');
          background-size: cover;
          background-position: center;
          padding: 6rem 0;
          color: #ffffff;
          overflow: hidden;
          margin-bottom: 4rem;
        }

        .hero-bg-overlay {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: linear-gradient(
            to bottom,
            rgba(2, 6, 23, 0.6) 0%,
            rgba(2, 6, 23, 0.75) 50%,
            rgba(2, 6, 23, 0.9) 100%
          );
          z-index: 1;
        }

        .hero-content {
          position: relative;
          z-index: 2;
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          width: 100%;
        }

        .hero-header-text {
          max-width: 750px;
          margin-bottom: 3rem;
        }

        .hero-subtitle {
          font-size: 0.85rem;
          font-weight: 800;
          letter-spacing: 0.15em;
          color: var(--accent);
          text-transform: uppercase;
          display: inline-block;
          margin-bottom: 1rem;
        }

        .hero-title {
          font-size: 3.75rem;
          color: #ffffff;
          margin-bottom: 1.25rem;
          font-family: var(--font-serif);
          font-weight: 800;
          letter-spacing: -0.01em;
          line-height: 1.15;
        }

        .hero-title span {
          display: inline-block;
        }

        .hero-desc {
          font-size: 1.15rem;
          color: rgba(255, 255, 255, 0.85);
          line-height: 1.7;
        }

        .hero-search-wrapper {
          width: 100%;
          max-width: 900px;
        }

        @media (max-width: 768px) {
          .hero-section {
            min-height: auto;
            padding: 4rem 0;
          }

          .hero-title {
            font-size: 2.5rem;
          }

          .hero-desc {
            font-size: 1rem;
          }
        }
      `}</style>
    </section>
  );
}
