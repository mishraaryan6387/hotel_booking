import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Hotels from "./pages/Hotels";
import HotelDetails from "./pages/HotelDetails";
import Checkout from "./pages/Checkout";
import Bookings from "./pages/Bookings";
import NotFound from "./pages/NotFound";
import About from "./pages/About";

// Centralized Page Transition Wrapper using custom curve
const PageWrapper = ({ children }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      style={{ 
        width: "100%", 
        display: "flex", 
        flexDirection: "column", 
        flex: 1 
      }}
    >
      {children}
    </motion.div>
  );
};

function AppContent() {
  const location = useLocation();

  return (
    <div className="app-container">
      <Navbar />
      
      {/* Main Content Area */}
      <main className="main-content">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<PageWrapper><Home /></PageWrapper>} />
            <Route path="/hotels" element={<PageWrapper><Hotels /></PageWrapper>} />
            <Route path="/hotel/:id" element={<PageWrapper><HotelDetails /></PageWrapper>} />
            <Route path="/checkout" element={<PageWrapper><Checkout /></PageWrapper>} />
            <Route path="/bookings" element={<PageWrapper><Bookings /></PageWrapper>} />
            <Route path="/about" element={<PageWrapper><About /></PageWrapper>} />
            <Route path="*" element={<PageWrapper><NotFound /></PageWrapper>} />
          </Routes>
        </AnimatePresence>
      </main>

      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <AppContent />
      <style>{`
        .app-container {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          background-color: var(--bg);
          color: var(--text-main);
          overflow-x: hidden;
        }

        .main-content {
          flex: 1;
          display: flex;
          flex-direction: column;
          position: relative;
        }
      `}</style>
    </Router>
  );
}
