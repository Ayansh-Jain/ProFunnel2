//eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import "./dream.css";
import { Rocket } from "lucide-react";

const Dream = () => {
  return (
    <section className="dream-business-section">
      <motion.div
        className="content-container"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <div className="icon-wrapper">
          <Rocket className="rocket-icon" />
        </div>

        <h1 className="main-heading">
          Let’s Build Your Dream <br />
          <span>Business System — Together!</span>
        </h1>

        <p className="sub-text">
          Stop running your business in pieces. Get a strong foundation —
          <br /> software + team + strategy — all from <strong>MyProFunnels Pvt. Ltd.</strong>
        </p>

        <motion.button
          className="cta-btn"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          🚀 Book Your Free 1-on-1 Strategy Call Now
        </motion.button>

        <div className="footer-info">
          <p>📞 Limited Slots</p>
          <span className="divider">|</span>
          <p>💻 100% Online Meeting</p>
        </div>
      </motion.div>
    </section>
  );
};

export default Dream;
