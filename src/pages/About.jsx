import { motion } from "framer-motion";
import { IoSparklesOutline, IoShieldCheckmarkOutline, IoGlobeOutline, IoPeopleOutline } from "react-icons/io5";

export default function About() {
  const stats = [
    { label: "Elite Destinations", val: "150+" },
    { label: "Five-Star Reviews", val: "25K+" },
    { label: "Global Partner Stays", val: "40+" },
    { label: "Bespoke Concierges", val: "24/7" },
  ];

  const values = [
    {
      title: "Authentic Luxury",
      desc: "Every villa, chalet, and suite undergoes rigorous on-site inspections to meet our golden standards of refinement.",
      icon: <IoSparklesOutline />,
    },
    {
      title: "Secure Reservations",
      desc: "Bank-grade encryption, zero hidden commission fees, and flexible booking cancellation protection.",
      icon: <IoShieldCheckmarkOutline />,
    },
    {
      title: "Eco-Conscious Travel",
      desc: "We prioritize eco-resorts committed to local wildlife preservation and carbon-neutral operations.",
      icon: <IoGlobeOutline />,
    },
  ];

  return (
    <div className="about-page container animate-fade" id="about-section">
      {/* Header Column */}
      <section className="about-hero">
        <motion.span 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="about-badge"
        >
          ✦ OUR LEGACY
        </motion.span>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="about-title"
        >
          Redefining Travel In<br />
          The Modern <span className="gradient-text">Era</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="about-lead"
        >
          LuxeHaven was founded in 2026 to deliver hand-curated stay experiences, matching travelers with architectural marvels and pristine destinations across the globe.
        </motion.p>
      </section>

      {/* Statistics Row */}
      <section className="about-stats-grid">
        {stats.map((st, idx) => (
          <motion.div
            key={st.label}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 + idx * 0.1 }}
            className="stat-card glass-panel"
          >
            <h3>{st.val}</h3>
            <p>{st.label}</p>
          </motion.div>
        ))}
      </section>

      {/* Values grid */}
      <section className="about-values-section">
        <h2 className="section-subtitle">Our Founding Principles</h2>
        <div className="values-grid">
          {values.map((val, idx) => (
            <motion.div
              key={val.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + idx * 0.1 }}
              className="value-card glass-panel"
            >
              <div className="value-icon">{val.icon}</div>
              <h4>{val.title}</h4>
              <p>{val.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <style>{`
        .about-page {
          padding-top: 8rem;
          padding-bottom: 6rem;
          display: flex;
          flex-direction: column;
          gap: 5rem;
          text-align: center;
        }

        .about-hero {
          max-width: 800px;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1.25rem;
        }

        .about-badge {
          color: var(--accent);
          font-weight: 700;
          font-size: 0.85rem;
          letter-spacing: 0.1em;
        }

        .about-title {
          font-size: 3rem;
          font-weight: 800;
          line-height: 1.2;
        }

        .about-lead {
          font-size: 1.15rem;
          color: var(--text-muted);
          line-height: 1.6;
        }

        /* Stats Grid */
        .about-stats-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 1.5rem;
        }

        @media (max-width: 768px) {
          .about-stats-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        .stat-card {
          padding: 2rem;
          background: rgba(255,255,255,0.02);
          border-radius: var(--radius);
          border: 1px solid var(--border-color);
        }

        .stat-card h3 {
          font-family: var(--font-number);
          font-size: 2.25rem;
          color: var(--accent);
          font-weight: 800;
          margin-bottom: 0.5rem;
        }

        .stat-card p {
          font-size: 0.85rem;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 0.05em;
          font-weight: 700;
        }

        /* Values Block */
        .about-values-section {
          display: flex;
          flex-direction: column;
          gap: 2.5rem;
        }

        .section-subtitle {
          font-size: 2rem;
          font-weight: 800;
        }

        .values-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 2rem;
        }

        @media (max-width: 992px) {
          .values-grid {
            grid-template-columns: 1fr;
          }
        }

        .value-card {
          padding: 2.5rem;
          text-align: left;
          background: var(--card-bg);
          border-radius: var(--radius);
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .value-icon {
          width: 48px;
          height: 48px;
          border-radius: 12px;
          background: rgba(91, 140, 255, 0.08);
          color: var(--accent);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.5rem;
          border: 1px solid rgba(91, 140, 255, 0.15);
        }

        .value-card h4 {
          font-size: 1.25rem;
          font-weight: 700;
        }

        .value-card p {
          color: var(--text-muted);
          font-size: 0.95rem;
          line-height: 1.6;
        }
      `}</style>
    </div>
  );
}
