//eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import "./hero.css";
import { ChevronDown } from "lucide-react";


const Hero = () => {
  return (
    <section className="hero">
      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        Already Running an Online Business?
      </motion.h2>

      <motion.h1
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        Let’s <span>Scale It with One Powerful System</span> & One Expert Team!
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.4 }}
      >
        If you’ve been running your business online for over a year — it’s time
        to stop juggling tools. From CRM to Ads — we handle your Tech,
        Marketing, and Sales under one roof.
      </motion.p>

      <motion.button
        className="hero-btn"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.97 }}
      >
        Book Your 1-on-1 Strategy Call Now
      </motion.button>

      <p className="slots">Limited Slots Available This Week</p>
      <p className="move-down"><ChevronDown style={{marginTop:"50px"}} /></p>
    </section>
  );
};

export default Hero;
