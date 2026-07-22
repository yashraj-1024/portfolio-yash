import { motion } from "framer-motion";
import "../styles/Loader.css";

function Loader() {
  return (
    <div className="loader">

      <motion.div
        className="loader-circle"
        animate={{ rotate: 360 }}
        transition={{
          repeat: Infinity,
          duration: 1.5,
          ease: "linear",
        }}
      />

      <motion.h1
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{
          repeat: Infinity,
          duration: 1,
          repeatType: "reverse",
        }}
      >
        Yashraj Portfolio
      </motion.h1>

      <p>Loading...</p>

    </div>
  );
}

export default Loader;