//eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import "./options.css";

const Options = () => {
  return (
    <section className="options-section">
      <motion.h2
        className="options-heading"
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
      >
        ✨ Choose What Fits Your <br /> Business Best
      </motion.h2>

      <div className="options-container">
        {/* --- Option 1 --- */}
        <motion.div
          className="option-card"
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <div className="option-header">
            
            <h3>All-in-One Software System</h3>
          </div>
          <div className="option-image">
            {/* Replace the src below with your own image */}
            <img src="/option1.png" alt="Software System Illustration" />
          </div>
          <p>
            Automate everything — CRM, Email, WhatsApp Funnels, Landing Pages, Payments & Reporting.
            No more tool-hopping — manage your full business from one place.
          </p>
        </motion.div>

        {/* --- Option 2 --- */}
        <motion.div
          className="option-card"
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
        >
          <div className="option-header">
            
            <h3>Done-For-You Expert Team</h3>
          </div>
          <div className="option-image">
            {/* Replace the src below with your own image */}
            <img src="/option2.png" alt="Expert Team Illustration" />
          </div>
          <p>
            Get a 6-member team working with you:
            <br />• Meta Ad Expert
            <br />• Graphic Designer / Video Editor
            <br />• Automation Expert
            <br />• Sales & Tele-calling Guide
          </p>
        </motion.div>
      </div>

      <motion.div
        className="options-footer"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.8 }}
      >
        <p>
          Whether you need software, a team — or both — we customize it to match your business goals.
        </p>

        <motion.button
          className="cta-btn"
          whileHover={{
            scale: 1.05,
            boxShadow: "0 6px 20px rgba(0, 123, 85, 0.4)",
          }}
          whileTap={{ scale: 0.95 }}
        >
          🪄 Schedule Your Strategy Call Now — Let’s Find What You Need Most!
        </motion.button>
      </motion.div>
    </section>
  );
};

export default Options;
