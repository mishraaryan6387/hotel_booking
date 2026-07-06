import { motion } from "framer-motion";
import { IoSyncOutline } from "react-icons/io5";

export default function ErrorPage({ message = "Failed to load hotel catalog details.", onRetry }) {
  const handleReload = () => {
    if (onRetry) {
      onRetry();
    } else {
      window.location.reload();
    }
  };

  return (
    <div className="error-page container animate-fade">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="error-card glass-panel"
      >
        {/* Premium SVG Vector Illustration */}
        <svg className="error-svg" viewBox="0 0 160 160" width="160" height="160" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="80" cy="80" r="70" stroke="rgba(239, 68, 68, 0.15)" strokeWidth="8" />
          <path d="M50 110L110 50" stroke="#ef4444" strokeWidth="4" strokeLinecap="round" />
          <rect x="55" y="65" width="50" height="35" rx="8" stroke="var(--text-muted)" strokeWidth="3" />
          <path d="M72 65V55C72 50 76 46 80 46C84 46 88 50 88 55V65" stroke="var(--accent)" strokeWidth="3" />
          <circle cx="80" cy="82" r="5" fill="#ef4444" />
          <line x1="80" y1="92" x2="80" y2="94" stroke="#ef4444" strokeWidth="3" strokeLinecap="round" />
        </svg>

        <h2 className="error-title">Connection Disrupted</h2>
        <p className="error-desc">
          {message} Please check your connection parameters and try again.
        </p>

        <button onClick={handleReload} className="btn btn-teal btn-retry-error">
          <IoSyncOutline size={18} />
          <span>Retry Connection</span>
        </button>
      </motion.div>

      <style>{`
        .error-page {
          min-height: 70vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 8rem 1.5rem 4rem;
        }

        .error-card {
          max-width: 500px;
          width: 100%;
          padding: 3.5rem;
          text-align: center;
          background: rgba(255, 255, 255, 0.02);
          border-color: rgba(255, 255, 255, 0.04);
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1.5rem;
        }

        .error-svg {
          margin-bottom: 0.5rem;
        }

        .error-title {
          font-family: var(--font-sans);
          font-weight: 800;
          font-size: 1.75rem;
        }

        .error-desc {
          font-size: 0.95rem;
          line-height: 1.6;
        }

        .btn-retry-error {
          height: 48px;
          padding: 0 2rem;
          border-radius: var(--radius);
        }
      `}</style>
    </div>
  );
}
