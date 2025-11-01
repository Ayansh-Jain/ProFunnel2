//eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import "./struggle.css";

const Struggle = () => {
  return (
    <section className="struggle-section">
      <div className="struggle-container">
        {/* Text Content */}
        <motion.div
          className="struggle-text"
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h2 className="struggle-title">
            😩 Tired of Managing Too Many <br className="hide-mobile" /> Tools & Freelancers
          </h2>

          <p>
            We understand the struggle — switching between designers, editors, ad experts,
            and automation every day. <br className="hide-mobile" />
            That’s why we built one simple solution — for founders like you who want:
          </p>

          <ul>
            <li>✅ One dashboard for all marketing needs</li>
            <li>✅ One expert team for every business function</li>
            <li>✅ One system that brings growth, not chaos</li>
          </ul>

          <motion.button
            className="cta-btn"
            whileHover={{
              scale: 1.05,
              
            }}
            whileTap={{ scale: 0.95 }}
          >
            🔥 Book a Free 1-on-1 Call — Let’s Simplify & Scale Your Business
          </motion.button>

          <p className="footer-text">By MyProFunnels Ventures Pvt. Ltd.</p>
        </motion.div>

        {/* Image */}
        <motion.div
          className="struggle-image"
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <img src="/struggle.png" alt="Struggling founder illustration" />
        </motion.div>
      </div>
    </section>
  );
};

export default Struggle;
