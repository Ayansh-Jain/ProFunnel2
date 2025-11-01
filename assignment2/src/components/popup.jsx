//eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from "framer-motion";
import React, { useEffect, useState } from "react";

import "./popup.css";

export default function Popup() {
  const [showPopup, setShowPopup] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 600) setShowPopup(true);
      else setShowPopup(false);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {showPopup && (
        <motion.div
          className="popup-container"
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 100 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <div className="popup-inner">
            <h3 className="popup-title">🚀 Let's Build Your Dream Business</h3>
            <button
              className="popup-btn"
              onClick={() =>
                window.open(
                  "https://live.skillsfavour.com/payment-link/68fc8be867ee3b46ba6a357c",
                  "_blank"
                )
              }
            >
              Book Your Free Strategy Call
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
