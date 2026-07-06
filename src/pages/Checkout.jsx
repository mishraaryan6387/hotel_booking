import { useState } from "react";
import { useLocation, useNavigate, Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { IoCalendarOutline, IoBedOutline, IoCardOutline, IoPersonOutline, IoMailOutline, IoCallOutline, IoCheckmarkCircle, IoSparkles } from "react-icons/io5";
import Loader from "../components/Loader";
import { createBooking } from "../services/hotelApi";

export default function Checkout() {
  const locationState = useLocation();
  const navigate = useNavigate();
  
  // Extract hotel and room selection from navigation state
  const { hotel, room } = locationState.state || {};

  if (!hotel || !room) {
    return (
      <div className="empty-checkout container animate-fade">
        <h2>No Active Selection</h2>
        <p>You haven't selected a hotel room to book yet. Explore our luxury portfolio to begin.</p>
        <Link to="/hotels" className="btn btn-primary" style={{ marginTop: "1rem" }}>
          Explore Hotels
        </Link>
      </div>
    );
  }

  // Set default dates if none were selected previously
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const dayAfter = new Date();
  dayAfter.setDate(tomorrow.getDate() + 3); // default 3 nights

  const formatDateString = (d) => d.toISOString().split("T")[0];

  // Booking states
  const [checkIn, setCheckIn] = useState(formatDateString(tomorrow));
  const [checkOut, setCheckOut] = useState(formatDateString(dayAfter));
  const [guests, setGuests] = useState("2");
  
  // Form fields
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [specialRequests, setSpecialRequests] = useState("");
  
  // Card mock details
  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");
  
  // Promo code
  const [promoCode, setPromoCode] = useState("");
  const [promoApplied, setPromoApplied] = useState(false);
  const [promoError, setPromoError] = useState("");

  const [processing, setProcessing] = useState(false);
  const [successBooking, setSuccessBooking] = useState(null);

  // Calculations
  const calculateNights = () => {
    const start = new Date(checkIn);
    const end = new Date(checkOut);
    const diffTime = Math.abs(end - start);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return isNaN(diffDays) ? 1 : diffDays;
  };

  const nights = calculateNights();
  const roomTotal = room.price * nights;
  const taxes = Math.round(roomTotal * 0.12);
  const serviceFee = 45;
  const discount = promoApplied ? Math.round(roomTotal * 0.10) : 0;
  const finalTotal = roomTotal + taxes + serviceFee - discount;

  const handleApplyPromo = () => {
    if (promoCode.trim().toUpperCase() === "LUXE10") {
      setPromoApplied(true);
      setPromoError("");
    } else {
      setPromoError("Invalid code. Try LUXE10 for 10% off room rates.");
      setPromoApplied(false);
    }
  };

  const handleSubmitBooking = async (e) => {
    e.preventDefault();
    if (!fullName || !email || !phone) {
      alert("Please fill in all personal information fields.");
      return;
    }
    if (!cardNumber || !expiry || !cvv) {
      alert("Please fill in payment details to complete mock reservation.");
      return;
    }

    setProcessing(true);
    try {
      const payload = {
        hotelId: hotel.id,
        hotelName: hotel.name,
        hotelImage: hotel.image,
        hotelLocation: hotel.location,
        roomId: room.id,
        roomName: room.name,
        roomPrice: room.price,
        checkIn,
        checkOut,
        nights,
        guests,
        totalPrice: finalTotal,
        guestDetails: {
          fullName,
          email,
          phone,
          specialRequests,
        },
      };

      const bookingResult = await createBooking(payload);
      setSuccessBooking(bookingResult);
    } catch (err) {
      console.error(err);
      alert("Failed to process transaction. Please try again.");
    } finally {
      setProcessing(false);
    }
  };

  if (successBooking) {
    return (
      <div className="success-screen container animate-fade">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="success-box glass-panel"
        >
          <div className="success-icon-wrapper">
            <IoCheckmarkCircle size={60} className="success-icon" />
          </div>
          
          <h2 className="success-title">Reservation Confirmed</h2>
          <span className="booking-ref-badge">
            Reference ID: <strong>{successBooking.id}</strong>
          </span>
          
          <p className="success-message">
            Thank you for choosing LuxeHaven. A digital itinerary with full details, local concierge contacts, and transfer coordinates has been dispatched to <strong>{successBooking.guestDetails.email}</strong>.
          </p>

          <div className="success-summary-card">
            <h4>Booking Details</h4>
            <div className="summary-row-item">
              <span>Property:</span>
              <strong>{successBooking.hotelName}</strong>
            </div>
            <div className="summary-row-item">
              <span>Accommodation:</span>
              <strong>{successBooking.roomName}</strong>
            </div>
            <div className="summary-row-item">
              <span>Check-in:</span>
              <strong>{successBooking.checkIn}</strong>
            </div>
            <div className="summary-row-item">
              <span>Check-out:</span>
              <strong>{successBooking.checkOut}</strong>
            </div>
            <div className="summary-row-item">
              <span>Nights:</span>
              <strong>{successBooking.nights}</strong>
            </div>
            <div className="summary-row-item total-success-row">
              <span>Amount Paid:</span>
              <strong>₹{successBooking.totalPrice}</strong>
            </div>
          </div>

          <div className="success-actions">
            <Link to="/bookings" className="btn btn-teal">
              View My Bookings
            </Link>
            <Link to="/" className="btn btn-secondary">
              Back to Home
            </Link>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="checkout-page container animate-fade">
      <h1>Secure Checkout</h1>
      <p className="checkout-subtitle">Review stay dates, calculate package inclusions, and process secure reservation.</p>

      {processing ? (
        <Loader fullPage size={50} />
      ) : (
        <div className="checkout-layout">
          {/* Checkout Forms */}
          <form onSubmit={handleSubmitBooking} className="checkout-left">
            {/* Stay Customization */}
            <div className="checkout-card glass-panel">
              <h3 className="card-sec-title">1. Customize Stay Dates</h3>
              <div className="date-fields-row">
                <div className="form-group flex-1">
                  <label className="form-label">Check-in</label>
                  <input
                    type="date"
                    required
                    value={checkIn}
                    onChange={(e) => setCheckIn(e.target.value)}
                    className="form-input"
                  />
                </div>
                <div className="form-group flex-1">
                  <label className="form-label">Check-out</label>
                  <input
                    type="date"
                    required
                    value={checkOut}
                    onChange={(e) => setCheckOut(e.target.value)}
                    className="form-input"
                  />
                </div>
                <div className="form-group flex-1">
                  <label className="form-label">Guests</label>
                  <select
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    className="form-input"
                  >
                    <option value="1">1 Guest</option>
                    <option value="2">2 Guests</option>
                    <option value="3">3 Guests</option>
                    <option value="4">4 Guests</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Guest Details */}
            <div className="checkout-card glass-panel">
              <h3 className="card-sec-title">2. Guest Information</h3>
              <div className="form-grid">
                <div className="form-group">
                  <label className="form-label">Full Name</label>
                  <div className="input-with-icon">
                    <IoPersonOutline className="input-icon" />
                    <input
                      type="text"
                      required
                      placeholder="Jane Doe"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="form-input"
                    />
                  </div>
                </div>
                
                <div className="form-group">
                  <label className="form-label">Email Address</label>
                  <div className="input-with-icon">
                    <IoMailOutline className="input-icon" />
                    <input
                      type="email"
                      required
                      placeholder="jane.doe@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="form-input"
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Phone Number</label>
                  <div className="input-with-icon">
                    <IoCallOutline className="input-icon" />
                    <input
                      type="tel"
                      required
                      placeholder="+1 (555) 019-2834"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="form-input"
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Special Requests (Optional)</label>
                  <input
                    type="text"
                    placeholder="E.g., high-floor suite, dietary restrictions, airport pickup"
                    value={specialRequests}
                    onChange={(e) => setSpecialRequests(e.target.value)}
                    className="form-input"
                  />
                </div>
              </div>
            </div>

            {/* Mock Payment Details */}
            <div className="checkout-card glass-panel">
              <h3 className="card-sec-title">3. Card Payment Inclusions</h3>
              <p className="mock-note">
                ⓘ LuxeHaven is in sandbox mode. Enter any mock card numbers to complete your booking.
              </p>
              
              <div className="form-grid">
                <div className="form-group full-width-field">
                  <label className="form-label">Card Number</label>
                  <div className="input-with-icon">
                    <IoCardOutline className="input-icon" />
                    <input
                      type="text"
                      required
                      placeholder="4000 1234 5678 9010"
                      maxLength={19}
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value)}
                      className="form-input"
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Expiration Date</label>
                  <input
                    type="text"
                    required
                    placeholder="MM/YY"
                    maxLength={5}
                    value={expiry}
                    onChange={(e) => setExpiry(e.target.value)}
                    className="form-input"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">CVV / Security Code</label>
                  <input
                    type="password"
                    required
                    placeholder="•••"
                    maxLength={4}
                    value={cvv}
                    onChange={(e) => setCvv(e.target.value)}
                    className="form-input"
                  />
                </div>
              </div>
            </div>

            <button type="submit" className="btn btn-teal btn-submit-checkout">
              Complete Booking & Reserve
            </button>
          </form>

          {/* Checkout Right Summary Sidebar */}
          <aside className="checkout-right">
            <div className="checkout-summary-card glass-panel">
              <h3 className="summary-title">Booking Summary</h3>
              
              <div className="summary-hotel-detail">
                <img src={hotel.image} alt={hotel.name} className="summary-hotel-img" />
                <div className="summary-hotel-info">
                  <h4>{hotel.name}</h4>
                  <p>{hotel.location}</p>
                </div>
              </div>

              <div className="summary-divider"></div>

              <div className="summary-stay-info">
                <div className="stay-info-item">
                  <IoBedOutline className="stay-icon" />
                  <div>
                    <span className="stay-label">Selected Room</span>
                    <span className="stay-value">{room.name}</span>
                  </div>
                </div>
                <div className="stay-info-item">
                  <IoCalendarOutline className="stay-icon" />
                  <div>
                    <span className="stay-label">Nights & Guests</span>
                    <span className="stay-value">{nights} night{nights !== 1 ? "s" : ""} • {guests} guest{guests !== "1" ? "s" : ""}</span>
                  </div>
                </div>
              </div>

              <div className="summary-divider"></div>

              {/* Promo Code Input */}
              <div className="promo-section">
                <label className="form-label">Promo Code</label>
                <div className="promo-input-row">
                  <input
                    type="text"
                    placeholder="E.g., LUXE10"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    disabled={promoApplied}
                    className="form-input promo-input"
                  />
                  <button
                    type="button"
                    onClick={handleApplyPromo}
                    disabled={promoApplied || !promoCode}
                    className="btn btn-secondary btn-apply-promo"
                  >
                    Apply
                  </button>
                </div>
                {promoApplied && (
                  <span className="promo-status success-promo">✓ Code LUXE10 applied (10% off room rate)</span>
                )}
                {promoError && (
                  <span className="promo-status error-promo">{promoError}</span>
                )}
              </div>

              <div className="summary-divider"></div>

              {/* Price Calculation details */}
              <div className="price-calc-details">
                <div className="calc-row">
                  <span>₹{room.price} x {nights} nights</span>
                  <span>₹{roomTotal}</span>
                </div>
                {promoApplied && (
                  <div className="calc-row discount-row">
                    <span>10% Room Discount</span>
                    <span>-₹{discount}</span>
                  </div>
                )}
                <div className="calc-row">
                  <span>Local VAT & Tourism Tax (12%)</span>
                  <span>₹{taxes}</span>
                </div>
                <div className="calc-row">
                  <span>Luxe Concierge Fee</span>
                  <span>₹{serviceFee}</span>
                </div>

                <div className="summary-divider"></div>

                <div className="calc-row total-row">
                  <span>Total (INR)</span>
                  <span>₹{finalTotal}</span>
                </div>
              </div>

              <div className="summary-footer-guarantee">
                <IoSparkles className="spark-gold" />
                <span>Instant Confirmation & Free Cancellation included.</span>
              </div>
            </div>
          </aside>
        </div>
      )}

      <style>{`
        .checkout-page {
          padding-top: 7.5rem;
          padding-bottom: 5rem;
          text-align: left;
        }

        .checkout-subtitle {
          color: var(--text-muted);
          margin-bottom: 3rem;
          font-weight: 500;
        }

        .checkout-layout {
          display: grid;
          grid-template-columns: 1fr 380px;
          gap: 3rem;
          align-items: start;
        }

        @media (max-width: 992px) {
          .checkout-layout {
            grid-template-columns: 1fr;
          }
        }

        .checkout-left {
          display: flex;
          flex-direction: column;
          gap: 2rem;
        }

        .checkout-card {
          padding: 2rem;
          border-radius: 14px;
          background-color: var(--card-bg);
          border: 1px solid var(--glass-border);
          box-shadow: var(--shadow);
        }

        .card-sec-title {
          font-family: var(--font-sans);
          font-weight: 700;
          font-size: 1.25rem;
          margin-bottom: 1.5rem;
          color: var(--text-main);
        }

        .date-fields-row {
          display: flex;
          gap: 1rem;
        }

        .flex-1 {
          flex: 1;
        }

        @media (max-width: 576px) {
          .date-fields-row {
            flex-direction: column;
          }
        }

        .form-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1.25rem;
        }

        @media (max-width: 576px) {
          .form-grid {
            grid-template-columns: 1fr;
          }
        }

        .full-width-field {
          grid-column: span 2;
        }

        @media (max-width: 576px) {
          .full-width-field {
            grid-column: span 1;
          }
        }

        .input-with-icon {
          position: relative;
          display: flex;
          align-items: center;
        }

        .input-icon {
          position: absolute;
          left: 14px;
          color: var(--text-muted);
        }

        .input-with-icon .form-input {
          padding-left: 42px;
        }

        .mock-note {
          background-color: rgba(13, 148, 136, 0.08);
          border: 1px dashed var(--accent-secondary);
          color: var(--accent-secondary);
          padding: 0.75rem 1rem;
          border-radius: 6px;
          font-size: 0.85rem;
          font-weight: 600;
          margin-bottom: 1.5rem;
        }

        .btn-submit-checkout {
          width: 100%;
          height: 52px;
          font-size: 1.05rem;
          border-radius: 10px;
        }

        /* Sidebar summary */
        .checkout-summary-card {
          padding: 2rem;
          border-radius: 14px;
          background-color: var(--card-bg);
          border: 1px solid var(--glass-border);
          box-shadow: var(--shadow);
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }

        .summary-title {
          font-family: var(--font-sans);
          font-weight: 700;
          font-size: 1.35rem;
          color: var(--text-main);
          text-align: left;
        }

        .summary-hotel-detail {
          display: flex;
          gap: 1rem;
          align-items: center;
          text-align: left;
        }

        .summary-hotel-img {
          width: 70px;
          height: 70px;
          border-radius: 8px;
          object-fit: cover;
        }

        .summary-hotel-info h4 {
          font-family: var(--font-sans);
          font-size: 1.05rem;
          font-weight: 700;
        }

        .summary-hotel-info p {
          font-size: 0.8rem;
          color: var(--text-muted);
          font-weight: 500;
        }

        .summary-divider {
          height: 1px;
          background-color: var(--border-color);
        }

        .summary-stay-info {
          display: flex;
          flex-direction: column;
          gap: 1rem;
          text-align: left;
        }

        .stay-info-item {
          display: flex;
          gap: 0.75rem;
          align-items: center;
        }

        .stay-icon {
          color: var(--accent-secondary);
          flex-shrink: 0;
        }

        .stay-label {
          display: block;
          font-size: 0.7rem;
          font-weight: 600;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        .stay-value {
          display: block;
          font-size: 0.9rem;
          font-weight: 700;
        }

        .promo-section {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          text-align: left;
        }

        .promo-input-row {
          display: flex;
          gap: 0.5rem;
        }

        .promo-input {
          height: 40px;
          font-size: 0.85rem;
        }

        .btn-apply-promo {
          padding: 0 1rem;
          height: 40px;
          font-size: 0.85rem;
          border-radius: 8px;
        }

        .promo-status {
          font-size: 0.8rem;
          font-weight: 600;
          margin-top: 2px;
        }

        .success-promo {
          color: #10b981;
        }

        .error-promo {
          color: #ef4444;
        }

        .price-calc-details {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
          text-align: left;
        }

        .calc-row {
          display: flex;
          justify-content: space-between;
          font-size: 0.9rem;
          color: var(--text-muted);
          font-weight: 500;
        }

        .discount-row {
          color: #10b981;
          font-weight: 600;
        }

        .total-row {
          font-size: 1.25rem;
          font-weight: 800;
          color: var(--text-main);
        }

        .summary-footer-guarantee {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.75rem;
          color: var(--text-muted);
          font-weight: 600;
          text-align: left;
        }

        .spark-gold {
          color: var(--accent);
          flex-shrink: 0;
        }

        /* Success Screen CSS */
        .success-screen {
          min-height: 70vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 4rem 0;
        }

        .success-box {
          max-width: 600px;
          width: 100%;
          padding: 3.5rem;
          border-radius: 20px;
          text-align: center;
          border: 1px solid var(--glass-border);
          box-shadow: var(--shadow);
          background-color: var(--card-bg);
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1.5rem;
        }

        .success-icon-wrapper {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 90px;
          height: 90px;
          border-radius: 50%;
          background-color: rgba(16, 185, 129, 0.1);
          color: #10b981;
        }

        .success-title {
          font-family: var(--font-sans);
          font-size: 2rem;
          font-weight: 800;
        }

        .booking-ref-badge {
          background-color: var(--bg);
          border: 1px solid var(--border-color);
          padding: 0.5rem 1.25rem;
          border-radius: 99px;
          font-size: 0.9rem;
          color: var(--text-muted);
        }

        .booking-ref-badge strong {
          color: var(--accent-secondary);
        }

        .success-message {
          font-size: 0.95rem;
          line-height: 1.6;
        }

        .success-summary-card {
          width: 100%;
          background-color: var(--bg);
          border: 1px solid var(--border-color);
          border-radius: 12px;
          padding: 1.5rem;
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
          text-align: left;
        }

        .success-summary-card h4 {
          font-family: var(--font-sans);
          font-size: 1.1rem;
          margin-bottom: 0.5rem;
          border-bottom: 1px solid var(--border-color);
          padding-bottom: 0.5rem;
        }

        .summary-row-item {
          display: flex;
          justify-content: space-between;
          font-size: 0.9rem;
          color: var(--text-muted);
        }

        .total-success-row {
          border-top: 1px solid var(--border-color);
          padding-top: 0.75rem;
          margin-top: 0.25rem;
          font-size: 1.05rem;
          font-weight: 700;
          color: var(--text-main);
        }

        .success-actions {
          display: flex;
          gap: 1rem;
          width: 100%;
          margin-top: 1rem;
        }

        .success-actions a {
          flex: 1;
        }

        /* Empty Checkout styling */
        .empty-checkout {
          padding: 7.5rem 1.5rem 4rem;
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1rem;
          min-height: 50vh;
          justify-content: center;
        }
      `}</style>
    </div>
  );
}
