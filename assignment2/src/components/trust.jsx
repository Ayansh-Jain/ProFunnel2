//eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import "./trust.css";
import {
  Globe,
  PenTool,
  Mail,
  BarChart3,
  Video,
  PhoneCall,
  Layers,
} from "lucide-react";

const Trust = () => {
  const features = [
    { icon: <Globe />, title: "Website & Funnel Building" },
    { icon: <PenTool />, title: "Identity & Graphic Creation" },
    { icon: <Mail />, title: "CRM & Email Automation" },
    { icon: <BarChart3 />, title: "Everything Runs Conversion Tracking" },
    { icon: <PhoneCall />, title: "Tele-calling & Email Automation" },
    { icon: <Video />, title: "Video WhatsApp & Content Creation" },
    { icon: <Layers />, title: "Lead Generation & Meta Ads" },
  ];

  return (
    <section className="trust-section">
      <h2 className="trust-title">🏆 Why 500+ Entrepreneurs Trust</h2>
      <p className="trust-subtitle">
        We are India’s leading Business Automation & Digital Growth Company helping founders grow faster with less stress.
      </p>

      <div className="trust-grid">
        {features.map((item, index) => (
          <motion.div
            key={index}
            className="trust-card"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.15 }}
          >
            <div className="trust-icon-circle">{item.icon}</div>
            <p className="trust-card-title">{item.title}</p>
          </motion.div>
        ))}
      </div>

      <motion.button
        className="cta-button"
        whileHover={{
          scale: 1.05,
          boxShadow: "0 10px 25px rgba(255, 238, 0, 0.4)",
        }}
        whileTap={{ scale: 0.95 }}
        onClick={() =>
          window.open(
            "https://live.skillsfavour.com/payment-link/68fc8be867ee3b46ba6a357c",
            "_blank"
          )
        }
      >
        🔥 Get Expert Guidance — <span>Book Your Free Strategy Call Now!</span>
      </motion.button>
    </section>
  );
};

export default Trust;
