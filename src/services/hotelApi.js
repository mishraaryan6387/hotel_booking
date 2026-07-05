import { hotels } from "../data/hotels";

// Helper to simulate network latency
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// Fetch all hotels in the database
export const getHotels = async () => {
  await delay(500); // simulate API latency
  return [...hotels];
};

// Fetch a single hotel by its unique ID
export const getHotelById = async (id) => {
  await delay(400); // simulate API latency
  const hotel = hotels.find((h) => h.id === id);
  if (!hotel) {
    throw new Error("Hotel not found");
  }
  return hotel;
};

// Search and filter hotels based on query and filters
export const searchHotels = async (params = {}) => {
  await delay(600); // simulate API latency
  
  let filteredHotels = [...hotels];
  const { location, priceRange, rating, amenities, sortBy, type } = params;

  // Filter by location (name, city, or state/location)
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
};

// local storage bookings mock APIs
export const getBookings = async () => {
  await delay(300);
  const local = localStorage.getItem("luxehaven_bookings");
  return local ? JSON.parse(local) : [];
};

export const createBooking = async (booking) => {
  await delay(800);
  const currentBookings = await getBookings();
  const newBooking = {
    ...booking,
    id: "LH-" + Math.floor(100000 + Math.random() * 900000),
    createdAt: new Date().toISOString(),
    status: "Confirmed",
  };
  currentBookings.unshift(newBooking);
  localStorage.setItem("luxehaven_bookings", JSON.stringify(currentBookings));
  return newBooking;
};

export const cancelBooking = async (bookingId) => {
  await delay(500);
  const currentBookings = await getBookings();
  const updated = currentBookings.map((b) =>
    b.id === bookingId ? { ...b, status: "Canceled" } : b
  );
  localStorage.setItem("luxehaven_bookings", JSON.stringify(updated));
  return true;
};
