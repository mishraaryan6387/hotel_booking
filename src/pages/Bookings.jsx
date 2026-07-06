import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { IoCalendarOutline, IoBedOutline, IoCloseCircleOutline, IoCheckmarkCircleOutline, IoInformationCircleOutline } from "react-icons/io5";
import Loader from "../components/Loader";
import { getBookings, cancelBooking } from "../services/hotelApi";

export default function Bookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cancelingId, setCancelingId] = useState(null);
  const [showCancelModal, setShowCancelModal] = useState(false);
  const [activeTab, setActiveTab] = useState("all"); // 'all' | 'confirmed' | 'canceled'

  async function loadBookings() {
    try {
      const data = await getBookings();
      setBookings(data);
    } catch (err) {
      console.error("Failed to load bookings", err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadBookings();
  }, []);

  const handleCancelClick = (id) => {
    setCancelingId(id);
    setShowCancelModal(true);
  };

  const handleConfirmCancel = async () => {
    if (!cancelingId) return;
    setLoading(true);
    setShowCancelModal(false);
    try {
      await cancelBooking(cancelingId);
      await loadBookings();
    } catch (err) {
      console.error(err);
      alert("Failed to cancel reservation.");
    } finally {
      setLoading(false);
      setCancelingId(null);
    }
  };

  const filteredBookings = bookings.filter((b) => {
    if (activeTab === "confirmed") return b.status === "Confirmed";
    if (activeTab === "canceled") return b.status === "Canceled";
    return true;
  });

  return (
    <div className="bookings-page container animate-fade">
      <h1>My Reservations</h1>
      <p className="bookings-subtitle">Track upcoming voyages, review custom amenities, and manage reservation schedules.</p>

      {/* Tabs Row */}
      <div className="bookings-tabs">
        <button
          onClick={() => setActiveTab("all")}
          className={`tab-btn ${activeTab === "all" ? "active-tab-btn" : ""}`}
        >
          All Bookings ({bookings.length})
        </button>
        <button
          onClick={() => setActiveTab("confirmed")}
          className={`tab-btn ${activeTab === "confirmed" ? "active-tab-btn" : ""}`}
        >
          Confirmed ({bookings.filter((b) => b.status === "Confirmed").length})
        </button>
        <button
          onClick={() => setActiveTab("canceled")}
          className={`tab-btn ${activeTab === "canceled" ? "active-tab-btn" : ""}`}
        >
          Canceled ({bookings.filter((b) => b.status === "Canceled").length})
        </button>
      </div>

      {loading ? (
        <Loader size={45} />
      ) : (
        <div className="bookings-list-wrapper">
          {filteredBookings.length === 0 ? (
            <div className="empty-bookings glass-panel">
              <IoInformationCircleOutline size={40} className="empty-icon" />
              <h3>No Bookings Found</h3>
              <p>
                {activeTab === "all"
                  ? "You don't have any stays booked yet. Begin by exploring our curated collections."
                  : activeTab === "confirmed"
                  ? "You do not have any active/confirmed bookings."
                  : "You do not have any canceled bookings."}
              </p>
              <Link to="/explore" className="btn btn-primary" style={{ marginTop: "1rem" }}>
                Find Your Haven
              </Link>
            </div>
          ) : (
            <div className="bookings-grid-list">
              <AnimatePresence mode="popLayout">
                {filteredBookings.map((booking) => (
                  <motion.div
                    key={booking.id}
                    layout
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    className="booking-dashboard-card glass-panel"
                  >
                    <div className="booking-card-top">
                      <img src={booking.hotelImage} alt={booking.hotelName} className="booking-hotel-img" />
                      <div className="booking-hotel-info">
                        <div className="badge-row">
                          <span className={`badge ${booking.status === "Confirmed" ? "badge-success" : "badge-danger"}`}>
                            {booking.status}
                          </span>
                          <span className="booking-id-tag">ID: {booking.id}</span>
                        </div>
                        <h3>{booking.hotelName}</h3>
                        <p>{booking.hotelLocation}</p>
                      </div>
                    </div>

                    <div className="booking-card-divider"></div>

                    <div className="booking-card-details">
                      <div className="details-col">
                        <span className="details-label">Stay Details</span>
                        <div className="details-val-item">
                          <IoBedOutline size={16} />
                          <span>{booking.roomName}</span>
                        </div>
                        <div className="details-val-item">
                          <IoCalendarOutline size={16} />
                          <span>{booking.checkIn} to {booking.checkOut}</span>
                        </div>
                      </div>

                      <div className="details-col">
                        <span className="details-label">Package Info</span>
                        <p className="detail-para-text">Guests: {booking.guests} Adult(s)</p>
                        <p className="detail-para-text">Duration: {booking.nights} night{booking.nights !== 1 ? "s" : ""}</p>
                      </div>

                      <div className="details-col price-details-col">
                        <span className="details-label">Amount Paid</span>
                        <span className="booking-price-val">₹{booking.totalPrice}</span>
                      </div>
                    </div>

                    {booking.status === "Confirmed" && (
                      <div className="booking-card-actions">
                        <button
                          onClick={() => handleCancelClick(booking.id)}
                          className="btn btn-secondary btn-cancel-booking"
                        >
                          <IoCloseCircleOutline size={16} />
                          <span>Cancel Reservation</span>
                        </button>
                      </div>
                    )}
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          )}
        </div>
      )}

      {/* Confirmation Modal */}
      {showCancelModal && (
        <div className="modal-overlay glass-panel animate-fade">
          <div className="modal-box glass-panel">
            <h3 className="modal-title">Cancel Booking</h3>
            <p className="modal-text">
              Are you sure you want to cancel reservation <strong>{cancelingId}</strong>? This action will set your status to Canceled and is irreversible.
            </p>
            <div className="modal-actions">
              <button onClick={handleConfirmCancel} className="btn btn-danger">
                Yes, Cancel Reservation
              </button>
              <button onClick={() => setShowCancelModal(false)} className="btn btn-secondary">
                No, Keep Booking
              </button>
            </div>
          </div>
        </div>
      )}

      <style>{`
        .bookings-page {
          padding-top: 7.5rem;
          padding-bottom: 5rem;
          text-align: left;
        }

        .bookings-subtitle {
          color: var(--text-muted);
          margin-bottom: 2.5rem;
          font-weight: 500;
        }

        /* Tabs styling */
        .bookings-tabs {
          display: flex;
          gap: 0.5rem;
          border-bottom: 1.5px solid var(--border-color);
          padding-bottom: 0.5rem;
          margin-bottom: 2.5rem;
        }

        .tab-btn {
          background: transparent;
          border: none;
          color: var(--text-muted);
          font-size: 0.95rem;
          font-weight: 600;
          padding: 0.5rem 1rem;
          cursor: pointer;
          border-radius: 6px;
          transition: all 0.2s ease;
        }

        .tab-btn:hover {
          color: var(--text-main);
          background-color: var(--border-color);
        }

        .active-tab-btn {
          color: var(--accent-secondary) !important;
          background-color: rgba(13, 148, 136, 0.08) !important;
        }

        /* Card list layout */
        .bookings-grid-list {
          display: flex;
          flex-direction: column;
          gap: 2rem;
        }

        .booking-dashboard-card {
          padding: 1.75rem;
          border-radius: 14px;
          background-color: var(--card-bg);
          border: 1px solid var(--glass-border);
          box-shadow: var(--shadow);
        }

        .booking-card-top {
          display: flex;
          gap: 1.5rem;
          align-items: center;
        }

        @media (max-width: 576px) {
          .booking-card-top {
            flex-direction: column;
            align-items: flex-start;
          }
        }

        .booking-hotel-img {
          width: 110px;
          height: 80px;
          border-radius: 10px;
          object-fit: cover;
        }

        .booking-hotel-info {
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
        }

        .badge-row {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .booking-id-tag {
          font-size: 0.8rem;
          font-weight: 700;
          color: var(--text-muted);
        }

        .booking-hotel-info h3 {
          font-family: var(--font-sans);
          font-weight: 700;
          font-size: 1.25rem;
        }

        .booking-hotel-info p {
          font-size: 0.85rem;
          color: var(--text-muted);
          font-weight: 600;
        }

        .booking-card-divider {
          height: 1px;
          background-color: var(--border-color);
          margin: 1.25rem 0;
        }

        .booking-card-details {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1.5rem;
        }

        @media (max-width: 768px) {
          .booking-card-details {
            grid-template-columns: 1fr;
            gap: 1rem;
          }
        }

        .details-col {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .details-label {
          font-size: 0.7rem;
          font-weight: 600;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        .details-val-item {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.9rem;
          font-weight: 600;
        }

        .detail-para-text {
          font-size: 0.9rem;
          font-weight: 600;
          color: var(--text-main);
        }

        .price-details-col {
          align-items: flex-end;
          justify-content: center;
        }

        @media (max-width: 768px) {
          .price-details-col {
            align-items: flex-start;
          }
        }

        .booking-price-val {
          font-size: 1.75rem;
          font-weight: 800;
          color: var(--accent-secondary);
        }

        .booking-card-actions {
          display: flex;
          justify-content: flex-end;
          border-top: 1px solid var(--border-color);
          padding-top: 1rem;
          margin-top: 1.25rem;
        }

        @media (max-width: 768px) {
          .booking-card-actions {
            justify-content: flex-start;
          }
        }

        .btn-cancel-booking {
          padding: 0.5rem 1rem;
          font-size: 0.85rem;
          border-radius: 6px;
        }

        /* Modal styling */
        .modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          width: 100vw;
          height: 100vh;
          background: rgba(0,0,0,0.5);
          backdrop-filter: blur(8px);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1000;
          border-radius: 0;
          border: none;
        }

        .modal-box {
          max-width: 450px;
          width: 100%;
          padding: 2rem;
          border-radius: 12px;
          background-color: var(--card-bg);
          border: 1px solid var(--glass-border);
          box-shadow: var(--shadow);
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }

        .modal-title {
          font-family: var(--font-sans);
          font-size: 1.25rem;
          font-weight: 700;
        }

        .modal-text {
          font-size: 0.95rem;
          line-height: 1.5;
        }

        .modal-actions {
          display: flex;
          gap: 1rem;
        }

        .modal-actions button {
          flex: 1;
        }

        /* Empty bookings */
        .empty-bookings {
          padding: 4rem 1.5rem;
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1rem;
          max-width: 500px;
          margin: 3rem auto;
          background-color: var(--card-bg);
          border: 1px solid var(--glass-border);
          box-shadow: var(--shadow);
        }

        .empty-icon {
          color: var(--accent-secondary);
        }

        .empty-bookings h3 {
          font-family: var(--font-sans);
          font-weight: 700;
          font-size: 1.25rem;
        }

        .empty-bookings p {
          font-size: 0.95rem;
          line-height: 1.5;
        }
      `}</style>
    </div>
  );
}
