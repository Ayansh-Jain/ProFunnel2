//eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaEnvelope, FaPhoneAlt, FaMapMarkerAlt } from "react-icons/fa";
import "./footer.css";

export default function Footer() {
  return (
    <footer className="footer-container">
      <motion.div
        className="footer-content"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        {/* 🔹 Left Section */}
        <div className="footer-section">
          <h2 className="footer-logo">MyProfunnels</h2>
          <p className="footer-desc">
            Empowering creators and entrepreneurs to turn ideas into thriving digital businesses.
          </p>
          <div className="footer-socials">
            <a href="#" aria-label="Facebook"><FaFacebookF /></a>
            <a href="#" aria-label="Instagram"><FaInstagram /></a>
            <a href="#" aria-label="LinkedIn"><FaLinkedinIn /></a>
          </div>
        </div>

        {/* 🔹 Middle Section */}
        <div className="footer-section">
          <h3 className="footer-heading">Quick Links</h3>
          <ul>
            <li><a href="#">About Us</a></li>
            <li><a href="#">Our Services</a></li>
            <li><a href="#">Careers</a></li>
            <li><a href="#">Testimonials</a></li>
            <li><a href="#">FAQs</a></li>
          </ul>
        </div>

        {/* 🔹 Right Section */}
        <div className="footer-section">
          <h3 className="footer-heading">Support</h3>
          <ul>
            <li><a href="#">Terms & Conditions</a></li>
            <li><a href="#">Privacy Policy</a></li>
            <li><a href="#">Refund Policy</a></li>
            <li><a href="#">Contact Us</a></li>
          </ul>
        </div>

        {/* 🔹 Contact Section */}
        <div className="footer-section contact">
          <h3 className="footer-heading">Contact Info</h3>
          <p><FaEnvelope /> info@dreamverse.com</p>
          <p><FaPhoneAlt /> +91 98765 43210</p>
          <p><FaMapMarkerAlt /> Bengaluru, India</p>
        </div>
      </motion.div>

      {/* Bottom Copyright */}
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} DreamVerse Pvt. Ltd. | All Rights Reserved</p>
      </div>
    </footer>
  );
}
