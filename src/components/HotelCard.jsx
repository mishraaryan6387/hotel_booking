import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { IoLocationOutline, IoStar } from "react-icons/io5";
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
  const { id, name, location, basePrice, rating, ratingCount, amenities, type, image } = hotel;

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
        <div className="card-badge-row">
          <span className="card-type-badge">{type}</span>
          <div className="card-rating-badge">
            <IoStar className="star-icon" />
            <span>{rating}</span>
          </div>
        </div>
      </div>

      <div className="card-content">
        <div className="card-location">
          <IoLocationOutline size={14} className="location-icon" />
          <span>{location}</span>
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
            Book Now
          </Link>
        </div>
      </div>

      <style>{`
        .hotel-card {
          border-radius: 16px;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          height: 100%;
          border: 1px solid var(--glass-border);
          box-shadow: var(--shadow);
          background-color: var(--card-bg);
          transition: box-shadow 0.3s ease;
        }

        .hotel-card:hover {
          box-shadow: 0 20px 30px -10px rgba(0, 0, 0, 0.15);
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
          transform: scale(1.06);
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
        }

        .card-type-badge {
          background-color: rgba(15, 23, 42, 0.75);
          backdrop-filter: blur(8px);
          color: #fff;
          font-size: 0.75rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          padding: 0.35rem 0.75rem;
          border-radius: 6px;
          border: 1px solid rgba(255, 255, 255, 0.1);
        }

        .card-rating-badge {
          background-color: rgba(255, 255, 255, 0.95);
          color: #000;
          font-size: 0.8rem;
          font-weight: 700;
          padding: 0.35rem 0.65rem;
          border-radius: 6px;
          display: flex;
          align-items: center;
          gap: 0.25rem;
          box-shadow: 0 4px 10px rgba(0,0,0,0.1);
        }

        .dark .card-rating-badge {
          background-color: var(--accent);
          color: #000;
        }

        .star-icon {
          color: #f59e0b;
          font-size: 0.9rem;
        }
        .dark .star-icon {
          color: #000;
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
          font-weight: 600;
        }

        .location-icon {
          color: var(--accent-secondary);
        }

        .card-title {
          font-size: 1.25rem;
          font-family: var(--font-sans);
          font-weight: 700;
          margin-bottom: 1rem;
          line-height: 1.4;
          display: -webkit-box;
          -webkit-line-clamp: 1;
          -webkit-box-orient: vertical;
          overflow: hidden;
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
          background-color: var(--bg);
          border: 1px solid var(--border-color);
          color: var(--text-muted);
          font-size: 0.85rem;
          transition: all 0.2s ease;
        }

        .amenity-icon-bubble:hover {
          color: var(--accent-secondary);
          border-color: var(--accent-secondary);
          background-color: rgba(13, 148, 136, 0.05);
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
          font-size: 1.5rem;
          font-weight: 800;
          color: var(--accent-secondary);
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
          padding: 0.6rem 1rem;
          border-radius: 8px;
        }
      `}</style>
    </motion.div>
  );
}
