import { useState, useEffect } from "react";
import { IoCloseOutline, IoOptionsOutline } from "react-icons/io5";

const AMENITIES_LIST = [
  "Free Wi-Fi",
  "Pool",
  "Gym",
  "Spa",
  "Breakfast",
  "Parking",
  "Pet Friendly",
];

const PROPERTY_TYPES = ["All", "Hotel", "Resort", "Apartment", "Villa"];

export default function Filter({ activeFilters = {}, onFilterChange, onReset }) {
  const [maxPrice, setMaxPrice] = useState(activeFilters.maxPrice || 15000);
  const [selectedRating, setSelectedRating] = useState(activeFilters.rating || 0);
  const [selectedAmenities, setSelectedAmenities] = useState(activeFilters.amenities || []);
  const [selectedType, setSelectedType] = useState(activeFilters.type || "All");
  const [sortBy, setSortBy] = useState(activeFilters.sortBy || "rating");

  useEffect(() => {
    // Update local state when parent filters change
    setMaxPrice(activeFilters.maxPrice || 15000);
    setSelectedRating(activeFilters.rating || 0);
    setSelectedAmenities(activeFilters.amenities || []);
    setSelectedType(activeFilters.type || "All");
    setSortBy(activeFilters.sortBy || "rating");
  }, [activeFilters]);

  const handlePriceChange = (e) => {
    const value = parseInt(e.target.value);
    setMaxPrice(value);
    onFilterChange({ ...activeFilters, maxPrice: value });
  };

  const handleRatingSelect = (rating) => {
    const value = selectedRating === rating ? 0 : rating;
    setSelectedRating(value);
    onFilterChange({ ...activeFilters, rating: value });
  };

  const handleAmenityToggle = (amenity) => {
    let updated;
    if (selectedAmenities.includes(amenity)) {
      updated = selectedAmenities.filter((a) => a !== amenity);
    } else {
      updated = [...selectedAmenities, amenity];
    }
    setSelectedAmenities(updated);
    onFilterChange({ ...activeFilters, amenities: updated });
  };

  const handleTypeSelect = (type) => {
    setSelectedType(type);
    onFilterChange({ ...activeFilters, type });
  };

  const handleSortSelect = (e) => {
    const value = e.target.value;
    setSortBy(value);
    onFilterChange({ ...activeFilters, sortBy: value });
  };

  const handleResetFilters = () => {
    setMaxPrice(15000);
    setSelectedRating(0);
    setSelectedAmenities([]);
    setSelectedType("All");
    setSortBy("rating");
    onReset();
  };

  return (
    <aside className="filter-sidebar glass-panel animate-fade">
      <div className="filter-header">
        <h3 className="filter-sidebar-title">
          <IoOptionsOutline size={20} className="filter-icon-title" />
          <span>Filters</span>
        </h3>
        <button onClick={handleResetFilters} className="btn-reset">
          Reset All
        </button>
      </div>

      <div className="filter-divider"></div>

      {/* Sort Section */}
      <div className="filter-section">
        <label className="form-label filter-section-label">Sort By</label>
        <select value={sortBy} onChange={handleSortSelect} className="form-input select-sort">
          <option value="rating">Top Rated</option>
          <option value="price-low">Price: Low to High</option>
          <option value="price-high">Price: High to Low</option>
        </select>
      </div>

      <div className="filter-divider"></div>

      {/* Property Type */}
      <div className="filter-section">
        <label className="form-label filter-section-label">Property Type</label>
        <div className="property-types-grid">
          {PROPERTY_TYPES.map((type) => (
            <button
              key={type}
              type="button"
              className={`type-btn ${selectedType === type ? "type-active" : ""}`}
              onClick={() => handleTypeSelect(type)}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      <div className="filter-divider"></div>

      {/* Price Range */}
      <div className="filter-section">
        <div className="price-labels">
          <label className="form-label filter-section-label">Max Nightly Price</label>
          <span className="price-value">₹{maxPrice}</span>
        </div>
        <input
          type="range"
          min="1000"
          max="15000"
          step="500"
          value={maxPrice}
          onChange={handlePriceChange}
          className="price-slider"
        />
        <div className="slider-limits">
          <span>₹1000</span>
          <span>₹15000+</span>
        </div>
      </div>

      <div className="filter-divider"></div>

      {/* Guest Ratings */}
      <div className="filter-section">
        <label className="form-label filter-section-label">Minimum Rating</label>
        <div className="rating-selector">
          {[4, 4.5, 4.8].map((rating) => (
            <button
              key={rating}
              type="button"
              className={`rating-btn ${selectedRating === rating ? "rating-active" : ""}`}
              onClick={() => handleRatingSelect(rating)}
            >
              {rating === 4 ? "4.0+" : rating === 4.5 ? "4.5+" : "4.8+"} ★
            </button>
          ))}
        </div>
      </div>

      <div className="filter-divider"></div>

      {/* Amenities Checkboxes */}
      <div className="filter-section">
        <label className="form-label filter-section-label">Amenities</label>
        <div className="amenities-checklist">
          {AMENITIES_LIST.map((amenity) => (
            <label key={amenity} className="checkbox-container">
              <input
                type="checkbox"
                checked={selectedAmenities.includes(amenity)}
                onChange={() => handleAmenityToggle(amenity)}
                className="checkbox-input"
              />
              <span className="checkmark"></span>
              <span className="checkbox-label">{amenity}</span>
            </label>
          ))}
        </div>
      </div>

      <style>{`
        .filter-sidebar {
          padding: 1.5rem;
          border-radius: 12px;
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
          height: fit-content;
        }

        .filter-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .filter-sidebar-title {
          font-family: var(--font-sans);
          font-size: 1.1rem;
          font-weight: 700;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .filter-icon-title {
          color: var(--accent);
        }

        .btn-reset {
          background: transparent;
          border: none;
          color: var(--accent-secondary);
          font-size: 0.85rem;
          font-weight: 600;
          cursor: pointer;
          transition: opacity 0.2s ease;
        }

        .btn-reset:hover {
          opacity: 0.8;
          text-decoration: underline;
        }

        .filter-divider {
          height: 1px;
          background-color: var(--border-color);
        }

        .filter-section {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .filter-section-label {
          font-size: 0.8rem;
          margin-bottom: 2px;
        }

        .select-sort {
          cursor: pointer;
        }

        .property-types-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 0.5rem;
        }

        .type-btn {
          padding: 0.5rem;
          font-size: 0.8rem;
          font-weight: 600;
          border-radius: 6px;
          border: 1px solid var(--border-color);
          background-color: var(--card-bg);
          color: var(--text-muted);
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .type-btn:hover {
          border-color: var(--accent-secondary);
          color: var(--text-main);
        }

        .type-active {
          background-color: var(--accent-secondary) !important;
          color: #fff !important;
          border-color: var(--accent-secondary) !important;
        }

        .price-labels {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .price-value {
          font-weight: 700;
          color: var(--accent-secondary);
          font-size: 1.1rem;
        }

        .price-slider {
          width: 100%;
          cursor: pointer;
          accent-color: var(--accent-secondary);
        }

        .slider-limits {
          display: flex;
          justify-content: space-between;
          font-size: 0.75rem;
          color: var(--text-muted);
        }

        .rating-selector {
          display: flex;
          gap: 0.5rem;
        }

        .rating-btn {
          flex: 1;
          padding: 0.5rem;
          font-size: 0.8rem;
          font-weight: 600;
          border-radius: 6px;
          border: 1px solid var(--border-color);
          background-color: var(--card-bg);
          color: var(--text-muted);
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .rating-btn:hover {
          border-color: var(--accent-secondary);
          color: var(--text-main);
        }

        .rating-active {
          border-color: var(--accent) !important;
          color: var(--accent) !important;
          background-color: rgba(91, 140, 255, 0.05) !important;
        }

        .amenities-checklist {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        /* Custom Checkbox Design */
        .checkbox-container {
          display: flex;
          align-items: center;
          position: relative;
          padding-left: 28px;
          cursor: pointer;
          font-size: 0.9rem;
          user-select: none;
          color: var(--text-muted);
          line-height: 20px;
        }

        .checkbox-container input {
          position: absolute;
          opacity: 0;
          cursor: pointer;
          height: 0;
          width: 0;
        }

        .checkmark {
          position: absolute;
          top: 0;
          left: 0;
          height: 20px;
          width: 20px;
          background-color: var(--card-bg);
          border: 1px solid var(--border-color);
          border-radius: 4px;
          transition: all 0.2s ease;
        }

        .checkbox-container:hover input ~ .checkmark {
          border-color: var(--accent-secondary);
        }

        .checkbox-container input:checked ~ .checkmark {
          background-color: var(--accent-secondary);
          border-color: var(--accent-secondary);
        }

        .checkmark:after {
          content: "";
          position: absolute;
          display: none;
        }

        .checkbox-container input:checked ~ .checkmark:after {
          display: block;
        }

        .checkbox-container .checkmark:after {
          left: 6px;
          top: 2px;
          width: 5px;
          height: 10px;
          border: solid white;
          border-width: 0 2px 2px 0;
          transform: rotate(45deg);
        }
      `}</style>
    </aside>
  );
}
