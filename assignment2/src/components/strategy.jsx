// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import "./strategy.css";

const Strategy = () => {
  return (
    <section className="strategy-section">
      <motion.div
        className="strategy-container"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        {/* Heading */}
        <motion.h2
          className="strategy-heading"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          This Strategy Call Is Only For <br /> Serious Entrepreneurs
        </motion.h2>

        <div className="strategy-content">
             {/* Image */}
          <motion.div
            className="strategy-image"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <img src="/strategy.png" alt="Entrepreneur illustration" />
          </motion.div>
          {/* Checklist Grid */}
          <motion.div
            className="strategy-checklist"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="check-item">
              ✅ Have been running your online business for at least a year
            </div>
            <div className="check-item">
              ✅ Have been offering services or digital products for over a year
            </div>
            <div className="check-item">
              ✅ Want to sell products online consistently with automation &
              expert structured growth
            </div>
            <div className="check-item">
              ✅ Want to scale with automation, systems, and structured
              strategies
            </div>
             <div className="check-item">
              ✅ Want to sell products online consistently with automation &
              expert structured growth
            </div>
            <div className="check-item">
              ✅ Want to scale with automation, systems, and structured
              strategies
            </div>
          </motion.div>

         
        </div>

        {/* CTA Button */}
        <motion.div
          className="cta-container"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <motion.button
            className="cta-glow-btn"
            whileHover={{
              scale: 1.05,
              boxShadow: "0 0 25px rgba(0, 255, 170, 0.6)",
            }}
            whileTap={{ scale: 0.95 }}
          >
            ✅ Yes, I Qualify — Book My 1-on-1 Call Now!
          </motion.button>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Strategy;
