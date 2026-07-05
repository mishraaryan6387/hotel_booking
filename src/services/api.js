import { hotels } from "../data/hotels";

// Helper to simulate network latency
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export const api = {
  // Fetch all hotels with optional filtering
  async getHotels(params = {}) {
    await delay(600); // simulate API latency
    
    let filteredHotels = [...hotels];
    const { location, priceRange, rating, amenities, sortBy, type } = params;

    // Filter by location
    if (location && location.trim() !== "") {
      const locLower = location.toLowerCase().trim();
      filteredHotels = filteredHotels.filter(
        (h) =>
          h.location.toLowerCase().includes(locLower) ||
          h.name.toLowerCase().includes(locLower) ||
          (h.city && h.city.toLowerCase().includes(locLower))
      );
    }

    // Filter by property type
    if (type && type !== "All") {
      filteredHotels = filteredHotels.filter((h) => h.type === type);
    }

    // Filter by max price (basePrice)
    if (priceRange && priceRange[1]) {
      filteredHotels = filteredHotels.filter((h) => h.basePrice <= priceRange[1]);
    }

    // Filter by rating
    if (rating) {
      filteredHotels = filteredHotels.filter((h) => h.rating >= rating);
    }

    // Filter by amenities
    if (amenities && amenities.length > 0) {
      filteredHotels = filteredHotels.filter((h) =>
        amenities.every((amenity) => h.amenities.includes(amenity))
      );
    }

    // Sort options
    if (sortBy) {
      if (sortBy === "price-low") {
        filteredHotels.sort((a, b) => a.basePrice - b.basePrice);
      } else if (sortBy === "price-high") {
        filteredHotels.sort((a, b) => b.basePrice - a.basePrice);
      } else if (sortBy === "rating") {
        filteredHotels.sort((a, b) => b.rating - a.rating);
      }
    }

    return filteredHotels;
  },

  // Fetch a single hotel by ID
  async getHotelById(id) {
    await delay(400); // simulate API latency
    const hotel = hotels.find((h) => h.id === id);
    if (!hotel) {
      throw new Error("Hotel not found");
    }
    return hotel;
  },

  // Get all bookings from localStorage
  async getBookings() {
    await delay(300);
    const local = localStorage.getItem("luxehaven_bookings");
    return local ? JSON.parse(local) : [];
  },

  // Create a new booking
  async createBooking(booking) {
    await delay(800); // simulate payment & booking processing
    const currentBookings = await this.getBookings();
    const newBooking = {
      ...booking,
      id: "LH-" + Math.floor(100000 + Math.random() * 900000),
      createdAt: new Date().toISOString(),
      status: "Confirmed",
    };
    currentBookings.unshift(newBooking); // Add new booking to front
    localStorage.setItem("luxehaven_bookings", JSON.stringify(currentBookings));
    return newBooking;
  },

  // Cancel an existing booking
  async cancelBooking(bookingId) {
    await delay(500);
    const currentBookings = await this.getBookings();
    const updated = currentBookings.map((b) =>
      b.id === bookingId ? { ...b, status: "Canceled" } : b
    );
    localStorage.setItem("luxehaven_bookings", JSON.stringify(updated));
    return true;
  },
};
export default api;
