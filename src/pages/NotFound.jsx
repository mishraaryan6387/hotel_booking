import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { IoHomeOutline } from "react-icons/io5";

export default function NotFound() {
  return (
    <div className="not-found-page container animate-fade">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="not-found-card glass-panel"
      >
        {/* Animated Hotel Vector Illustration */}
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
          className="illustration-box"
        >
          <svg viewBox="0 0 160 160" width="160" height="160" fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* Cloud */}
            <path d="M30 65C30 59.4772 34.4772 55 40 55H45C49.9706 55 54 59.0294 54 64C54 64.6738 53.9257 65.3303 53.7842 65.9602C55.0743 65.3402 56.5298 65 58.0625 65C62.9985 65 67 69.0015 67 73.9375C67 78.8735 62.9985 82.875 58.0625 82.875H38C33.5817 82.875 30 79.2933 30 74.875C30 70.4567 33.5817 66.875 38 66.875C38 66.875 38 66.875 38 66.875C38 65.8398 30 68 30 65Z" fill="rgba(255, 255, 255, 0.03)" />
            
            {/* Hotel Building */}
            <rect x="55" y="45" width="50" height="90" rx="4" fill="rgba(255, 255, 255, 0.02)" stroke="var(--border-color)" strokeWidth="3" />
            <rect x="70" y="115" width="20" height="20" rx="2" fill="var(--accent)" />
            
            {/* Glowing Windows */}
            <motion.rect
              animate={{ fill: ["rgba(255, 255, 255, 0.1)", "#5B8CFF", "rgba(255, 255, 255, 0.1)"] }}
              transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
              x="63" y="58" width="10" height="10" rx="1"
            />
            <motion.rect
              animate={{ fill: ["rgba(255, 255, 255, 0.1)", "#5B8CFF", "rgba(255, 255, 255, 0.1)"] }}
              transition={{ repeat: Infinity, duration: 3, delay: 0.5, ease: "easeInOut" }}
              x="87" y="58" width="10" height="10" rx="1"
            />
            <motion.rect
              animate={{ fill: ["#5B8CFF", "rgba(255, 255, 255, 0.1)", "#5B8CFF"] }}
              transition={{ repeat: Infinity, duration: 2, delay: 1, ease: "easeInOut" }}
              x="63" y="78" width="10" height="10" rx="1"
            />
            <motion.rect
              animate={{ fill: ["rgba(255, 255, 255, 0.1)", "rgba(255, 255, 255, 0.1)", "#5B8CFF"] }}
              transition={{ repeat: Infinity, duration: 3.5, ease: "easeInOut" }}
              x="87" y="78" width="10" height="10" rx="1"
            />
            <rect x="63" y="98" width="10" height="10" rx="1" fill="rgba(255, 255, 255, 0.1)" />
            <rect x="87" y="98" width="10" height="10" rx="1" fill="rgba(255, 255, 255, 0.1)" />
            
            {/* Roof Peak */}
            <path d="M45 45L80 20L115 45Z" fill="rgba(255, 255, 255, 0.03)" stroke="var(--border-color)" strokeWidth="3" strokeLinejoin="round" />
            
            {/* Key / Question Ring */}
            <motion.circle
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 10, ease: "linear" }}
              cx="110" cy="90" r="12" stroke="var(--accent-secondary)" strokeWidth="2.5" strokeDasharray="4 4"
            />
          </svg>
        </motion.div>

        <h2 className="not-found-title">Haven Not Found</h2>
        <span className="error-code-badge">ERROR CODE: 404</span>
        <p className="not-found-desc">
          The luxury escape, resort, or path you are looking for has been moved, renamed, or is currently undergoing private renovations.
        </p>

        <Link to="/" className="btn btn-primary btn-notfound-home">
          <IoHomeOutline size={16} />
          <span>Return Home</span>
        </Link>
      </motion.div>

      <style>{`
        .not-found-page {
          min-height: 75vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 8.5rem 1.5rem 4rem;
        }

        .not-found-card {
          max-width: 500px;
          width: 100%;
          padding: 4rem 3.5rem;
          text-align: center;
          background: rgba(255, 255, 255, 0.02);
          border-color: rgba(255, 255, 255, 0.04);
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1.5rem;
        }

        .illustration-box {
          margin-bottom: 0.5rem;
        }

        .not-found-title {
          font-family: var(--font-sans);
          font-weight: 800;
          font-size: 2rem;
          margin-bottom: 2px;
        }

        .error-code-badge {
          background-color: rgba(255, 255, 255, 0.04);
          border: 1px solid var(--border-color);
          padding: 0.35rem 0.85rem;
          border-radius: 99px;
          font-family: var(--font-number);
          font-size: 0.8rem;
          font-weight: 700;
          letter-spacing: 0.05em;
          color: var(--accent);
        }

        .not-found-desc {
          font-size: 0.95rem;
          line-height: 1.6;
        }

        .btn-notfound-home {
          height: 48px;
          padding: 0 2rem;
          border-radius: var(--radius);
        }
      `}</style>
    </div>
  );
}
