import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { IoLocationOutline, IoStar, IoCheckmarkCircleOutline, IoPeopleOutline, IoBedOutline, IoResizeOutline, IoArrowBack } from "react-icons/io5";
import { FaWifi, FaSwimmingPool, FaDumbbell, FaSpa, FaParking, FaHamburger, FaDog } from "react-icons/fa";
import Loader from "../components/Loader";
import api from "../services/api";

const getAmenityIcon = (name) => {
  switch (name) {
    case "Free Wi-Fi": return <FaWifi />;
    case "Pool": return <FaSwimmingPool />;
    case "Gym": return <FaDumbbell />;
    case "Spa": return <FaSpa />;
    case "Parking": return <FaParking />;
    case "Breakfast": return <FaHamburger />;
    case "Pet Friendly": return <FaDog />;
    default: return <IoCheckmarkCircleOutline />;
  }
};

export default function HotelDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [hotel, setHotel] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeImageIdx, setActiveImageIdx] = useState(0);

  useEffect(() => {
    async function loadHotel() {
      try {
        setLoading(true);
        const data = await api.getHotelById(id);
        setHotel(data);
      } catch (err) {
        setError("We couldn't retrieve the details for this hotel. It might not exist.");
      } finally {
        setLoading(false);
      }
    }
    loadHotel();
  }, [id]);

  const handleBookRoom = (room) => {
    // Navigate to checkout and pass hotel and room selection as state
    navigate("/checkout", {
      state: {
        hotel,
        room,
      },
    });
  };

  if (loading) return <Loader fullPage size={50} />;

  if (error || !hotel) {
    return (
      <div className="error-container container animate-fade">
        <h2>Something went wrong</h2>
        <p>{error}</p>
        <button onClick={() => navigate("/explore")} className="btn btn-primary" style={{ marginTop: "1rem" }}>
          Back to Explore
        </button>
      </div>
    );
  }

  const { name, location, description, basePrice, rating, ratingCount, amenities, gallery, rooms, reviews } = hotel;

  return (
    <div className="details-page container animate-fade">
      {/* Back Button */}
      <button onClick={() => navigate(-1)} className="btn-back">
        <IoArrowBack size={18} />
        <span>Back to results</span>
      </button>

      {/* Title Header */}
      <div className="details-header">
        <div className="title-section">
          <div className="rating-row">
            <div className="stars">
              <IoStar className="star" />
              <span className="rating-number">{rating}</span>
              <span className="rating-count">({ratingCount} verified reviews)</span>
            </div>
          </div>
          <h1>{name}</h1>
          <div className="location-row">
            <IoLocationOutline size={16} className="loc-icon" />
            <span>{location}</span>
          </div>
        </div>
        <div className="price-badge-header">
          <span className="from-label">From</span>
          <h2>₹{basePrice}<span> /night</span></h2>
        </div>
      </div>

      {/* Gallery Section */}
      <div className="gallery-section">
        <div className="main-image-wrapper">
          <img src={gallery[activeImageIdx]} alt={name} className="main-gallery-img" />
        </div>
        <div className="thumbnails-grid">
          {gallery.map((img, idx) => (
            <button
              key={idx}
              className={`thumbnail-btn ${activeImageIdx === idx ? "active-thumbnail" : ""}`}
              onClick={() => setActiveImageIdx(idx)}
            >
              <img src={img} alt={`Thumbnail ${idx + 1}`} />
            </button>
          ))}
        </div>
      </div>

      {/* Content Columns */}
      <div className="details-layout">
        <div className="details-left">
          {/* About Section */}
          <div className="section-block">
            <h3 className="block-title">About the Property</h3>
            <p className="property-description">{description}</p>
          </div>

          {/* Amenities Grid */}
          <div className="section-block">
            <h3 className="block-title">Premium Amenities Included</h3>
            <div className="amenities-grid-detailed">
              {amenities.map((amenity) => (
                <div key={amenity} className="amenity-item-detailed">
                  <span className="amenity-icon-span">{getAmenityIcon(amenity)}</span>
                  <span className="amenity-name-span">{amenity}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Rooms List */}
          <div className="section-block" id="rooms-section">
            <h3 className="block-title">Select Accommodation</h3>
            <div className="rooms-list">
              {rooms.map((room) => (
                <div key={room.id} className="room-card glass-panel">
                  <div className="room-img-wrapper">
                    <img src={room.image} alt={room.name} />
                  </div>
                  <div className="room-details">
                    <h4 className="room-title">{room.name}</h4>
                    <p className="room-desc">{room.description}</p>
                    
                    <div className="room-specs">
                      <span className="spec-tag"><IoPeopleOutline /> Up to {room.capacity} Guests</span>
                      <span className="spec-tag"><IoBedOutline /> {room.beds}</span>
                      <span className="spec-tag"><IoResizeOutline /> {room.size}</span>
                    </div>

                    <div className="room-features">
                      {room.amenities.map((feature) => (
                        <span key={feature} className="feature-dot-tag">✓ {feature}</span>
                      ))}
                    </div>

                    <div className="room-footer">
                      <div className="room-price-col">
                        <span className="room-price-label">Price per night</span>
                        <span className="room-price-amount">₹{room.price}</span>
                      </div>
                      <button onClick={() => handleBookRoom(room)} className="btn btn-teal btn-book-room">
                        Reserve Suite
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Reviews List */}
          <div className="section-block">
            <h3 className="block-title">Guest Sentiment ({reviews.length} Review{reviews.length !== 1 ? "s" : ""})</h3>
            <div className="reviews-list-details">
              {reviews.map((rev) => (
                <div key={rev.id} className="review-item glass-panel">
                  <div className="review-header-row">
                    <span className="reviewer-name">{rev.user}</span>
                    <span className="review-stars">{"★".repeat(Math.round(rev.rating))}</span>
                  </div>
                  <span className="review-date">Reviewed on {rev.date}</span>
                  <p className="review-text">"{rev.comment}"</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Sidebar Quick Booking Card */}
        <aside className="details-sidebar">
          <div className="sticky-booking-card glass-panel">
            <h3>Bespoke Stays</h3>
            <p>Select your desired room type below to review complete package terms, breakfast upgrades, and secure checkout options.</p>
            <div className="sidebar-divider"></div>
            <div className="guarantees-list">
              <div className="guarantee-item">
                <IoCheckmarkCircleOutline className="guarantee-icon" />
                <span>Best rate guaranteed</span>
              </div>
              <div className="guarantee-item">
                <IoCheckmarkCircleOutline className="guarantee-icon" />
                <span>Flexible cancellation options</span>
              </div>
              <div className="guarantee-item">
                <IoCheckmarkCircleOutline className="guarantee-icon" />
                <span>Zero hidden reservation fees</span>
              </div>
            </div>
            <a href="#rooms-section" className="btn btn-primary btn-jump-rooms">
              View Available Rooms
            </a>
          </div>
        </aside>
      </div>

      <style>{`
        .details-page {
          padding-top: 1.5rem;
          padding-bottom: 5rem;
        }

        .btn-back {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          background: transparent;
          border: none;
          color: var(--text-muted);
          font-weight: 600;
          cursor: pointer;
          margin-bottom: 2rem;
          transition: color 0.2s ease;
          font-size: 0.95rem;
        }

        .btn-back:hover {
          color: var(--text-main);
        }

        .details-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          margin-bottom: 2rem;
          text-align: left;
        }

        .title-section h1 {
          font-size: 2.5rem;
          margin: 0.5rem 0;
          font-family: var(--font-serif);
        }

        .rating-row {
          display: flex;
          align-items: center;
        }

        .star {
          color: #f59e0b;
          margin-right: 0.25rem;
        }

        .rating-number {
          font-weight: 700;
          color: var(--text-main);
          margin-right: 0.5rem;
        }

        .rating-count {
          color: var(--text-muted);
          font-size: 0.85rem;
        }

        .location-row {
          display: flex;
          align-items: center;
          gap: 0.25rem;
          color: var(--text-muted);
          font-size: 0.95rem;
          font-weight: 600;
        }

        .loc-icon {
          color: var(--accent-secondary);
        }

        .price-badge-header {
          text-align: right;
        }

        .from-label {
          font-size: 0.8rem;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: var(--text-muted);
          font-weight: 600;
        }

        .price-badge-header h2 {
          font-size: 2.25rem;
          color: var(--accent-secondary);
          font-family: var(--font-sans);
          font-weight: 800;
        }

        .price-badge-header h2 span {
          font-size: 0.95rem;
          color: var(--text-muted);
          font-weight: 500;
        }

        /* Gallery CSS */
        .gallery-section {
          display: flex;
          flex-direction: column;
          gap: 1rem;
          margin-bottom: 3rem;
        }

        .main-image-wrapper {
          width: 100%;
          height: 500px;
          border-radius: 16px;
          overflow: hidden;
          box-shadow: var(--shadow);
          border: 1px solid var(--border-color);
        }

        .main-gallery-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .thumbnails-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1rem;
        }

        .thumbnail-btn {
          height: 120px;
          border-radius: 10px;
          overflow: hidden;
          border: 2px solid transparent;
          cursor: pointer;
          box-shadow: var(--shadow);
          transition: all 0.2s ease;
          padding: 0;
          background: transparent;
        }

        .thumbnail-btn img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .active-thumbnail {
          border-color: var(--accent-secondary);
          transform: scale(0.98);
        }

        /* Columns Layout */
        .details-layout {
          display: grid;
          grid-template-columns: 1fr 340px;
          gap: 3rem;
          align-items: start;
        }

        @media (max-width: 992px) {
          .details-layout {
            grid-template-columns: 1fr;
          }
          .details-header {
            flex-direction: column;
            align-items: flex-start;
            gap: 1.5rem;
          }
          .price-badge-header {
            text-align: left;
          }
          .main-image-wrapper {
            height: 350px;
          }
          .thumbnail-btn {
            height: 80px;
          }
        }

        .details-left {
          display: flex;
          flex-direction: column;
          gap: 3rem;
          text-align: left;
        }

        .section-block {
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }

        .block-title {
          font-family: var(--font-sans);
          font-weight: 700;
          font-size: 1.5rem;
          border-bottom: 1.5px solid var(--border-color);
          padding-bottom: 0.5rem;
        }

        .property-description {
          font-size: 1.05rem;
          line-height: 1.7;
        }

        /* Amenities Grid Details */
        .amenities-grid-detailed {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1.25rem;
        }

        @media (max-width: 576px) {
          .amenities-grid-detailed {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        .amenity-item-detailed {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .amenity-icon-span {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 38px;
          height: 38px;
          border-radius: 50%;
          background-color: var(--card-bg);
          border: 1px solid var(--border-color);
          color: var(--accent-secondary);
        }

        .amenity-name-span {
          font-weight: 500;
          font-size: 0.95rem;
        }

        /* Rooms List */
        .rooms-list {
          display: flex;
          flex-direction: column;
          gap: 2rem;
        }

        .room-card {
          border-radius: 12px;
          overflow: hidden;
          background-color: var(--card-bg);
          border: 1px solid var(--glass-border);
          box-shadow: var(--shadow);
          display: grid;
          grid-template-columns: 240px 1fr;
        }

        @media (max-width: 768px) {
          .room-card {
            grid-template-columns: 1fr;
          }
        }

        .room-img-wrapper {
          height: 100%;
          min-height: 200px;
        }

        .room-img-wrapper img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .room-details {
          padding: 1.5rem;
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .room-title {
          font-family: var(--font-sans);
          font-size: 1.3rem;
          font-weight: 700;
        }

        .room-desc {
          font-size: 0.95rem;
        }

        .room-specs {
          display: flex;
          flex-wrap: wrap;
          gap: 1rem;
          font-size: 0.85rem;
          color: var(--text-muted);
          font-weight: 600;
        }

        .spec-tag {
          display: inline-flex;
          align-items: center;
          gap: 0.35rem;
        }

        .room-features {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
        }

        .feature-dot-tag {
          font-size: 0.75rem;
          background-color: var(--bg);
          border: 1px solid var(--border-color);
          padding: 0.25rem 0.6rem;
          border-radius: 4px;
          color: var(--text-muted);
          font-weight: 500;
        }

        .room-footer {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          border-top: 1px solid var(--border-color);
          padding-top: 1rem;
          margin-top: 0.5rem;
        }

        .room-price-col {
          display: flex;
          flex-direction: column;
          text-align: left;
        }

        .room-price-label {
          font-size: 0.75rem;
          color: var(--text-muted);
          font-weight: 600;
        }

        .room-price-amount {
          font-size: 1.6rem;
          font-weight: 800;
          color: var(--accent-secondary);
          line-height: 1;
        }

        .btn-book-room {
          padding: 0.65rem 1.75rem;
        }

        /* Reviews Block */
        .reviews-list-details {
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }

        .review-item {
          padding: 1.5rem;
          border-radius: 10px;
          background-color: var(--card-bg);
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          border: 1px solid var(--glass-border);
        }

        .review-header-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .reviewer-name {
          font-weight: 700;
          color: var(--text-main);
        }

        .review-stars {
          color: #f59e0b;
        }

        .review-date {
          font-size: 0.8rem;
          color: var(--text-muted);
        }

        .review-text {
          font-size: 0.95rem;
          line-height: 1.5;
          font-style: italic;
        }

        /* Sidebar Booking Card */
        .sticky-booking-card {
          padding: 2rem;
          border-radius: 16px;
          background-color: var(--card-bg);
          border: 1px solid var(--glass-border);
          box-shadow: var(--shadow);
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
          text-align: left;
          position: sticky;
          top: 90px;
        }

        .sticky-booking-card h3 {
          font-family: var(--font-sans);
          font-weight: 700;
          font-size: 1.35rem;
        }

        .sticky-booking-card p {
          font-size: 0.9rem;
          line-height: 1.5;
        }

        .sidebar-divider {
          height: 1px;
          background-color: var(--border-color);
        }

        .guarantees-list {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .guarantee-item {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.85rem;
          color: var(--text-muted);
          font-weight: 600;
        }

        .guarantee-icon {
          color: var(--accent-secondary);
        }

        .btn-jump-rooms {
          width: 100%;
          text-align: center;
          height: 46px;
        }
      `}</style>
    </div>
  );
}
