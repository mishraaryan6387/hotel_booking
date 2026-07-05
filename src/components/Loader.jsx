import { motion } from "framer-motion";

export default function Loader({ size = 50, fullPage = false }) {
  const containerStyle = fullPage
    ? {
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "60vh",
        width: "100%",
      }
    : {
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "2rem",
        width: "100%",
      };

  return (
    <div style={containerStyle}>
      <motion.div
        animate={{ rotate: 360 }}
        transition={{
          repeat: Infinity,
          ease: "linear",
          duration: 1.2,
        }}
        style={{
          width: size,
          height: size,
          borderRadius: "50%",
          border: "3px solid var(--border-color)",
          borderTopColor: "var(--accent-secondary)",
          boxSizing: "border-box",
        }}
      />
      <motion.p
        initial={{ opacity: 0.5 }}
        animate={{ opacity: [0.5, 1, 0.5] }}
        transition={{
          repeat: Infinity,
          duration: 1.5,
          ease: "easeInOut",
        }}
        style={{
          marginTop: "1rem",
          fontSize: "0.9rem",
          fontWeight: 500,
          letterSpacing: "0.05em",
          color: "var(--text-muted)",
          textTransform: "uppercase",
        }}
      >
        Loading Luxury...
      </motion.p>
    </div>
  );
}
