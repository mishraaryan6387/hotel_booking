import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { IoLocationOutline } from "react-icons/io5";
import { FaWifi, FaSwimmingPool, FaDumbbell, FaSpa, FaParking, FaHamburger, FaDog } from "react-icons/fa";

// Map amenity strings to icons
const getAmenityIcon = (name) => {
  switch (name) {
    case "Free Wi-Fi":
      return <FaWifi title="Free Wi-Fi" />;
    case "Pool":
      return <FaSwimmingPool title="Pool" />;
    case "Gym":
      return <FaDumbbell title="Gym" />;
    case "Spa":
      return <FaSpa title="Spa" />;
    case "Parking":
      return <FaParking title="Parking" />;
    case "Breakfast":
      return <FaHamburger title="Breakfast" />;
    case "Pet Friendly":
      return <FaDog title="Pet Friendly" />;
    default:
      return null;
  }
};

export default function HotelCard({ hotel }) {
  const { id, name, location, basePrice, rating, amenities, type, image, city } = hotel;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="hotel-card glass-panel"
    >
      <div className="card-image-wrapper">
        <img src={image} alt={name} className="card-image" loading="lazy" />
        {/* Glow Gradient Overlay on Hover */}
        <div className="card-gradient-overlay"></div>
        
        <div className="card-badge-row">
          <span className="card-type-badge">{type}</span>
          <div className="card-rating-badge">
            <span className="card-stars">{"★".repeat(Math.round(rating))}</span>
          </div>
        </div>
      </div>

      <div className="card-content">
        <div className="card-location">
          <IoLocationOutline size={14} className="location-icon" />
          <span>{city || location}</span>
        </div>
        
        <h3 className="card-title">{name}</h3>

        <div className="card-amenities">
          {amenities.slice(0, 4).map((amenity) => (
            <div key={amenity} className="amenity-icon-bubble">
              {getAmenityIcon(amenity)}
            </div>
          ))}
          {amenities.length > 4 && (
            <span className="amenity-more-tag">+{amenities.length - 4}</span>
          )}
        </div>

        <div className="card-divider"></div>

        <div className="card-footer">
          <div className="card-price-section">
            <span className="price-label">From</span>
            <div className="price-display">
              <span className="price-amount">₹{basePrice}</span>
              <span className="price-frequency">/night</span>
            </div>
          </div>

          <Link to={`/hotel/${id}`} className="btn btn-teal card-action-btn">
            Book
          </Link>
        </div>
      </div>

      <style>{`
        .hotel-card {
          border-radius: var(--radius);
          overflow: hidden;
          display: flex;
          flex-direction: column;
          height: 100%;
          border: 1px solid var(--border-color);
          box-shadow: var(--shadow);
          background-color: var(--card-bg);
          transition: box-shadow 0.3s ease;
        }

        .hotel-card:hover {
          box-shadow: 0 25px 50px -10px rgba(255, 140, 56, 0.15);
          border-color: rgba(255, 140, 56, 0.3);
        }

        .card-image-wrapper {
          position: relative;
          height: 220px;
          overflow: hidden;
          width: 100%;
        }

        .card-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.5s ease;
        }

        .hotel-card:hover .card-image {
          transform: scale(1.08);
        }

        /* Hover Gradient Overlay */
        .card-gradient-overlay {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: linear-gradient(
            to bottom,
            rgba(0, 0, 0, 0) 0%,
            rgba(5, 5, 5, 0.45) 100%
          );
          opacity: 0;
          transition: opacity 0.3s ease;
          pointer-events: none;
          z-index: 1;
        }

        .hotel-card:hover .card-gradient-overlay {
          opacity: 1;
        }

        .card-badge-row {
          position: absolute;
          top: 1rem;
          left: 1rem;
          right: 1rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
          pointer-events: none;
          z-index: 2;
        }

        .card-type-badge {
          background-color: rgba(5, 5, 5, 0.7);
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
          color: #fff;
          font-size: 0.75rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          padding: 0.35rem 0.75rem;
          border-radius: 8px;
          border: 1px solid var(--border-color);
        }

        .card-rating-badge {
          background-color: rgba(5, 5, 5, 0.7);
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
          color: var(--accent);
          font-size: 0.85rem;
          font-weight: 700;
          padding: 0.35rem 0.65rem;
          border-radius: 8px;
          display: flex;
          align-items: center;
          box-shadow: 0 4px 10px rgba(0,0,0,0.2);
          border: 1px solid var(--border-color);
        }

        .card-stars {
          color: var(--accent);
          letter-spacing: 0.05em;
          text-shadow: 0 0 5px rgba(255, 140, 56, 0.3);
        }

        .card-content {
          padding: 1.5rem;
          display: flex;
          flex-direction: column;
          flex: 1;
        }

        .card-location {
          display: flex;
          align-items: center;
          gap: 0.25rem;
          font-size: 0.8rem;
          color: var(--text-muted);
          margin-bottom: 0.5rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        .location-icon {
          color: var(--accent);
        }

        .card-title {
          font-size: 1.35rem;
          font-family: var(--font-serif);
          font-weight: 800;
          margin-bottom: 1rem;
          line-height: 1.3;
          display: -webkit-box;
          -webkit-line-clamp: 1;
          -webkit-box-orient: vertical;
          overflow: hidden;
          text-align: left;
        }

        .card-amenities {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          margin-top: auto;
          margin-bottom: 1.25rem;
        }

        .amenity-icon-bubble {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 32px;
          height: 32px;
          border-radius: 50%;
          background-color: rgba(255, 255, 255, 0.02);
          border: 1px solid var(--border-color);
          color: var(--text-muted);
          font-size: 0.85rem;
          transition: all 0.2s ease;
        }

        .amenity-icon-bubble:hover {
          color: var(--accent);
          border-color: var(--accent);
          background-color: rgba(255, 140, 56, 0.05);
        }

        .amenity-more-tag {
          font-size: 0.75rem;
          font-weight: 700;
          color: var(--text-muted);
          margin-left: 0.25rem;
        }

        .card-divider {
          height: 1px;
          background-color: var(--border-color);
          margin-bottom: 1rem;
        }

        .card-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .card-price-section {
          display: flex;
          flex-direction: column;
          text-align: left;
        }

        .price-label {
          font-size: 0.7rem;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: var(--text-muted);
          font-weight: 600;
        }

        .price-display {
          display: flex;
          align-items: baseline;
        }

        .price-amount {
          font-size: 1.6rem;
          font-weight: 800;
          color: var(--accent);
          line-height: 1;
        }

        .price-frequency {
          font-size: 0.8rem;
          color: var(--text-muted);
          font-weight: 500;
          margin-left: 1px;
        }

        .card-action-btn {
          font-size: 0.85rem;
          padding: 0.6rem 1.25rem;
          border-radius: var(--radius);
        }
      `}</style>
    </motion.div>
  );
}
