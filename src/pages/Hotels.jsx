import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { IoSearchOutline } from "react-icons/io5";
import Filter from "../components/Filter";
import HotelCard from "../components/HotelCard";
import Loader from "../components/Loader";
import { searchHotels } from "../services/hotelApi";

export default function Hotels() {
  const routerLocation = useLocation();
  
  // Extract initial search from URL query parameters
  const getQueryParams = () => {
    const params = new URLSearchParams(routerLocation.search);
    return {
      location: params.get("location") || "",
      checkIn: params.get("checkIn") || "",
      checkOut: params.get("checkOut") || "",
      guests: params.get("guests") || "1",
    };
  };

  const initialParams = getQueryParams();

  // Search input state
  const [searchQuery, setSearchQuery] = useState(initialParams.location);

  // Filters state (merging URL location)
  const [filters, setFilters] = useState({
    location: initialParams.location,
    maxPrice: 15000,
    rating: 0,
    amenities: [],
    type: "All",
    sortBy: "rating",
  });

  const [hotelsList, setHotelsList] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch hotels whenever filters change
  useEffect(() => {
    async function fetchFilteredHotels() {
      setLoading(true);
      try {
        const queryParams = {
          location: filters.location,
          priceRange: [0, filters.maxPrice],
          rating: filters.rating,
          amenities: filters.amenities,
          type: filters.type,
          sortBy: filters.sortBy,
        };
        // Call the service function, never call APIs directly inside components
        const data = await searchHotels(queryParams);
        setHotelsList(data);
      } catch (err) {
        console.error("Error fetching hotels", err);
      } finally {
        setLoading(false);
      }
    }
    fetchFilteredHotels();
  }, [filters]);

  // Sync state if URL changes (e.g. searching from Nav or Hero)
  useEffect(() => {
    const updated = getQueryParams();
    setSearchQuery(updated.location);
    setFilters((prev) => ({
      ...prev,
      location: updated.location,
    }));
  }, [routerLocation.search]);

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setFilters((prev) => ({
      ...prev,
      location: searchQuery,
    }));
  };

  const handleReset = () => {
    setSearchQuery("");
    setFilters({
      location: "",
      maxPrice: 15000,
      rating: 0,
      amenities: [],
      type: "All",
      sortBy: "rating",
    });
  };

  return (
    <div className="explore-page container animate-fade">
      {/* Search Header Banner */}
      <div className="explore-header glass-panel">
        <form onSubmit={handleSearchSubmit} className="explore-search-form">
          <IoSearchOutline className="search-icon" size={20} />
          <input
            type="text"
            placeholder="Search by destination or hotel name..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="explore-search-input"
          />
          <button type="submit" className="btn btn-teal btn-search">
            Search
          </button>
        </form>
        
        {filters.location && (
          <p className="search-summary">
            Showing results for <strong>"{filters.location}"</strong>
            {initialParams.checkIn && ` • Stay: ${initialParams.checkIn} to ${initialParams.checkOut}`}
            {initialParams.guests && ` • ${initialParams.guests} Guest(s)`}
          </p>
        )}
      </div>

      {/* Main Filter & Listing Grid */}
      <div className="explore-workspace">
        <Filter
          activeFilters={filters}
          onFilterChange={handleFilterChange}
          onReset={handleReset}
        />

        <main className="listings-area">
          <div className="listings-meta">
            <h2 className="listings-count-title">
              {loading ? "Searching..." : `${hotelsList.length} Luxury Stay${hotelsList.length !== 1 ? "s" : ""} Available`}
            </h2>
          </div>

          {loading ? (
            <Loader skeleton />
          ) : (
            <AnimatePresence mode="popLayout">
              {hotelsList.length === 0 ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="no-results glass-panel"
                >
                  <svg className="no-results-svg" viewBox="0 0 120 120" width="120" height="120" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="60" cy="60" r="50" stroke="var(--border-color)" strokeWidth="2" strokeDasharray="6 6" />
                    <rect x="35" y="45" width="50" height="40" rx="10" stroke="var(--text-muted)" strokeWidth="2" />
                    <path d="M48 45V38C48 35.7909 49.7909 34 52 34H68C70.2091 34 72 35.7909 72 38V45" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" />
                    <line x1="43" y1="58" x2="77" y2="58" stroke="var(--border-color)" strokeWidth="2" strokeLinecap="round" />
                    <line x1="43" y1="68" x2="65" y2="68" stroke="var(--border-color)" strokeWidth="2" strokeLinecap="round" />
                    <circle cx="85" cy="85" r="14" fill="var(--bg)" stroke="var(--accent-secondary)" strokeWidth="2" />
                    <line x1="94" y1="94" x2="105" y2="105" stroke="var(--accent-secondary)" strokeWidth="3" strokeLinecap="round" />
                  </svg>
                  <h3>No Hotels Found</h3>
                  <p>
                    We couldn't find any stays matching your selected criteria. Try widening your price filter or selecting fewer amenities.
                  </p>
                  <button onClick={handleReset} className="btn btn-primary" style={{ marginTop: "1rem" }}>
                    Clear All Filters
                  </button>
                </motion.div>
              ) : (
                <motion.div
                  layout
                  className="hotels-grid"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                >
                  {hotelsList.map((hotel) => (
                    <HotelCard key={hotel.id} hotel={hotel} />
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          )}
        </main>
      </div>

      <style>{`
        .explore-page {
          padding-top: 7.5rem;
          padding-bottom: 5rem;
        }

        .explore-header {
          padding: 1.5rem;
          border-radius: var(--radius);
          margin-bottom: 2.5rem;
          border: 1px solid var(--glass-border);
          box-shadow: var(--shadow);
          background-color: var(--card-bg);
        }

        .explore-search-form {
          display: flex;
          align-items: center;
          background-color: var(--bg);
          border: 1px solid var(--border-color);
          border-radius: 10px;
          padding: 0.35rem 0.5rem 0.35rem 1rem;
          width: 100%;
          gap: 0.5rem;
        }

        .search-icon {
          color: var(--text-muted);
          flex-shrink: 0;
        }

        .explore-search-input {
          border: none;
          background: transparent;
          width: 100%;
          font-family: var(--font-sans);
          font-size: 1rem;
          color: var(--text-main);
          outline: none;
        }

        .explore-search-input::placeholder {
          color: var(--text-muted);
        }

        .btn-search {
          padding: 0.6rem 1.5rem;
          font-size: 0.9rem;
          border-radius: var(--radius);
        }

        .search-summary {
          margin-top: 1rem;
          font-size: 0.9rem;
          color: var(--text-muted);
          text-align: left;
        }

        /* Workspace Grid */
        .explore-workspace {
          display: grid;
          grid-template-columns: 300px 1fr;
          gap: 2.5rem;
          align-items: start;
        }

        @media (max-width: 992px) {
          .explore-workspace {
            grid-template-columns: 1fr;
          }
        }

        .listings-area {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .listings-meta {
          text-align: left;
          border-bottom: 1px solid var(--border-color);
          padding-bottom: 0.75rem;
        }

        .listings-count-title {
          font-family: var(--font-sans);
          font-size: 1.35rem;
          font-weight: 700;
        }

        .hotels-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 2rem;
        }

        @media (max-width: 650px) {
          .hotels-grid {
            grid-template-columns: 1fr;
          }
        }

        /* No Results Styling */
        .no-results {
          padding: 3.5rem;
          text-align: center;
          border-radius: var(--radius);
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

        .no-results-icon {
          color: var(--accent);
        }

        .no-results h3 {
          font-family: var(--font-sans);
          font-weight: 700;
          font-size: 1.35rem;
        }

        .no-results p {
          font-size: 0.95rem;
          line-height: 1.5;
        }
      `}</style>
    </div>
  );
}
