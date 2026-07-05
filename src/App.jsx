import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Explore from "./pages/Explore";
import HotelDetails from "./pages/HotelDetails";
import Checkout from "./pages/Checkout";
import Bookings from "./pages/Bookings";

export default function App() {
  return (
    <Router>
      <div className="app-container">
        <Navbar />
        
        {/* Main Content Area */}
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/explore" element={<Explore />} />
            <Route path="/hotel/:id" element={<HotelDetails />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/bookings" element={<Bookings />} />
          </Routes>
        </main>

        <Footer />
      </div>

      <style>{`
        .app-container {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          background-color: var(--bg);
          color: var(--text-main);
        }

        .main-content {
          flex: 1;
          display: flex;
          flex-direction: column;
        }
      `}</style>
    </Router>
  );
}
