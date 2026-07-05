import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { IoLocationOutline, IoCalendarOutline, IoPeopleOutline, IoSearch } from "react-icons/io5";

export default function SearchBar({ initialValues = {}, compact = false }) {
  const navigate = useNavigate();
  const [location, setLocation] = useState(initialValues.location || "");
  const [checkIn, setCheckIn] = useState(initialValues.checkIn || "");
  const [checkOut, setCheckOut] = useState(initialValues.checkOut || "");
  const [guests, setGuests] = useState(initialValues.guests || "1");

  const handleSubmit = (e) => {
    e.preventDefault();
    // Build query params
    const params = new URLSearchParams();
    if (location) params.append("location", location);
    if (checkIn) params.append("checkIn", checkIn);
    if (checkOut) params.append("checkOut", checkOut);
    if (guests) params.append("guests", guests);

    // Redirect to Explore page with search filters
    navigate(`/explore?${params.toString()}`);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className={`search-bar glass-panel animate-slide-up ${compact ? "search-bar-compact" : ""}`}
    >
      <div className="search-field">
        <div className="field-icon">
          <IoLocationOutline size={18} />
        </div>
        <div className="field-inputs">
          <label className="form-label field-label">Destination</label>
          <input
            type="text"
            placeholder="Where are you going?"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="search-input"
          />
        </div>
      </div>

      <div className="search-divider"></div>

      <div className="search-field">
        <div className="field-icon">
          <IoCalendarOutline size={18} />
        </div>
        <div className="field-inputs">
          <label className="form-label field-label">Check-in</label>
          <input
            type="date"
            value={checkIn}
            onChange={(e) => setCheckIn(e.target.value)}
            className="search-input date-input"
          />
        </div>
      </div>

      <div className="search-divider"></div>

      <div className="search-field">
        <div className="field-icon">
          <IoCalendarOutline size={18} />
        </div>
        <div className="field-inputs">
          <label className="form-label field-label">Check-out</label>
          <input
            type="date"
            value={checkOut}
            onChange={(e) => setCheckOut(e.target.value)}
            className="search-input date-input"
          />
        </div>
      </div>

      <div className="search-divider"></div>

      <div className="search-field">
        <div className="field-icon">
          <IoPeopleOutline size={18} />
        </div>
        <div className="field-inputs">
          <label className="form-label field-label">Guests</label>
          <select
            value={guests}
            onChange={(e) => setGuests(e.target.value)}
            className="search-input select-input"
          >
            <option value="1">1 Guest</option>
            <option value="2">2 Guests</option>
            <option value="3">3 Guests</option>
            <option value="4">4 Guests</option>
            <option value="5+">5+ Guests</option>
          </select>
        </div>
      </div>

      <button type="submit" className="btn btn-teal search-submit-btn" aria-label="Search">
        <IoSearch size={18} />
        <span className="search-text">Search</span>
      </button>

      <style>{`
        .search-bar {
          display: flex;
          align-items: center;
          background: var(--glass-bg);
          border: 1px solid var(--glass-border);
          border-radius: 16px;
          padding: 0.75rem 1.25rem;
          width: 100%;
          box-shadow: var(--shadow);
          gap: 1rem;
        }

        .search-bar-compact {
          border-radius: 12px;
          padding: 0.5rem 1rem;
          background: var(--card-bg);
        }

        .search-field {
          display: flex;
          align-items: center;
          flex: 1;
          gap: 0.75rem;
          text-align: left;
          min-width: 150px;
        }

        .field-icon {
          color: var(--accent);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .field-inputs {
          display: flex;
          flex-direction: column;
          width: 100%;
        }

        .field-label {
          font-size: 0.75rem;
          margin-bottom: 2px;
          font-weight: 700;
        }

        .search-input {
          background: transparent;
          border: none;
          color: var(--text-main);
          font-family: var(--font-sans);
          font-size: 0.95rem;
          font-weight: 500;
          outline: none;
          width: 100%;
        }

        .search-input::placeholder {
          color: var(--text-muted);
          opacity: 0.8;
        }

        .date-input {
          cursor: pointer;
        }

        .select-input {
          cursor: pointer;
          appearance: none;
          -webkit-appearance: none;
        }

        .search-divider {
          width: 1px;
          height: 40px;
          background-color: var(--border-color);
        }

        .search-submit-btn {
          height: 48px;
          padding: 0 1.75rem;
          border-radius: 10px;
          flex-shrink: 0;
        }

        @media (max-width: 992px) {
          .search-bar {
            flex-direction: column;
            align-items: stretch;
            padding: 1.5rem;
            gap: 1.25rem;
          }

          .search-divider {
            display: none;
          }

          .search-field {
            border-bottom: 1px solid var(--border-color);
            padding-bottom: 0.75rem;
          }

          .search-submit-btn {
            height: 52px;
            width: 100%;
          }
        }
      `}</style>
    </form>
  );
}
