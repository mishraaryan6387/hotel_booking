import { motion } from "framer-motion";

export default function Loader({ size = 50, fullPage = false, skeleton = false }) {
  if (skeleton) {
    // Pulsating skeleton cards grid matching hotel-card structure
    return (
      <div className="skeleton-grid">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="skeleton-card glass-panel">
            <div className="skeleton-image-wrapper">
              <div className="skeleton-img-box pulsating-bg"></div>
            </div>
            <div className="skeleton-content">
              <div className="skeleton-text-line short pulsating-bg"></div>
              <div className="skeleton-text-line medium pulsating-bg"></div>
              <div className="skeleton-amenities-row">
                <div className="skeleton-circle pulsating-bg"></div>
                <div className="skeleton-circle pulsating-bg"></div>
                <div className="skeleton-circle pulsating-bg"></div>
              </div>
              <div className="skeleton-divider"></div>
              <div className="skeleton-footer-row">
                <div className="skeleton-text-line short pulsating-bg"></div>
                <div className="skeleton-btn-box pulsating-bg"></div>
              </div>
            </div>
          </div>
        ))}

        <style>{`
          .skeleton-grid {
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            gap: 2rem;
            width: 100%;
            padding: 1rem 0;
          }

          @media (max-width: 650px) {
            .skeleton-grid {
              grid-template-columns: 1fr;
            }
          }

          .skeleton-card {
            border-radius: var(--radius);
            overflow: hidden;
            display: flex;
            flex-direction: column;
            background-color: var(--card-bg);
            border: 1px solid var(--border-color);
            height: 400px;
          }

          .skeleton-image-wrapper {
            height: 220px;
            width: 100%;
          }

          .skeleton-img-box {
            width: 100%;
            height: 100%;
          }

          .skeleton-content {
            padding: 1.5rem;
            display: flex;
            flex-direction: column;
            gap: 1rem;
            flex: 1;
          }

          .skeleton-text-line {
            height: 16px;
            border-radius: 4px;
          }

          .skeleton-text-line.short {
            width: 45%;
          }

          .skeleton-text-line.medium {
            width: 80%;
            height: 22px;
            margin: 0.25rem 0;
          }

          .skeleton-amenities-row {
            display: flex;
            gap: 0.5rem;
            margin-top: 0.5rem;
          }

          .skeleton-circle {
            width: 32px;
            height: 32px;
            border-radius: 50%;
          }

          .skeleton-divider {
            height: 1px;
            background-color: var(--border-color);
            margin-top: auto;
          }

          .skeleton-footer-row {
            display: flex;
            justify-content: space-between;
            align-items: center;
          }

          .skeleton-btn-box {
            width: 90px;
            height: 38px;
            border-radius: var(--radius);
          }

          .pulsating-bg {
            background: linear-gradient(
              90deg,
              rgba(255, 255, 255, 0.03) 25%,
              rgba(255, 255, 255, 0.08) 37%,
              rgba(255, 255, 255, 0.03) 63%
            );
            background-size: 400% 100%;
            animation: pulsate 1.4s ease infinite;
          }

          @keyframes pulsate {
            0% { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
          }
        `}</style>
      </div>
    );
  }

  const containerStyle = fullPage
    ? {
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "60vh",
        width: "100%",
      }
    : {
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "2rem",
        width: "100%",
      };

  return (
    <div style={containerStyle}>
      <motion.div
        animate={{ rotate: 360 }}
        transition={{
          repeat: Infinity,
          ease: "linear",
          duration: 1.2,
        }}
        style={{
          width: size,
          height: size,
          borderRadius: "50%",
          border: "3px solid var(--border-color)",
          borderTopColor: "var(--accent-secondary)",
          boxSizing: "border-box",
        }}
      />
      <motion.p
        initial={{ opacity: 0.5 }}
        animate={{ opacity: [0.5, 1, 0.5] }}
        transition={{
          repeat: Infinity,
          duration: 1.5,
          ease: "easeInOut",
        }}
        style={{
          marginTop: "1rem",
          fontSize: "0.9rem",
          fontWeight: 500,
          letterSpacing: "0.05em",
          color: "var(--text-muted)",
          textTransform: "uppercase",
        }}
      >
        Loading Luxury...
      </motion.p>
    </div>
  );
}
