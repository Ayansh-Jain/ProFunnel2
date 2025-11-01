// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import "./test.css";
import { useState, useEffect } from "react";
import { MoveLeft ,MoveRight } from "lucide-react";
const testimonials = [
  {
    name: "Ananya Sharra",
    role: "E-commerce Founder",
    image: "https://randomuser.me/api/portraits/women/65.jpg",
    quote:
      "“After joining MyProFunnels, we replaced 5 tools & 3 freelancers — now everything runs smoother!”",
    rating: 5,
  },
  {
    name: "Rajesh Singh",
    role: "Digital Coach",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
    quote:
      "“Their automation helped me save 6 hours daily — I can finally focus on growth.”",
    rating: 5,
  },
  {
    name: "Wei Chen",
    role: "Marketing Agency Owner",
    image: "https://randomuser.me/api/portraits/men/74.jpg",
    quote:
      "“We scaled 3x faster after integrating MyProFunnels into our process.”",
    rating: 5,
  },
  {
    name: "Isabella Gomez",
    role: "Entrepreneur",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
    quote:
      "“The setup was incredibly easy — I’ve never seen a system this seamless!”",
    rating: 5,
  },
  {
    name: "Liam Patel",
    role: "Startup Founder",
    image: "https://randomuser.me/api/portraits/men/88.jpg",
    quote:
      "“My team collaboration skyrocketed — it’s like everything runs on autopilot.”",
    rating: 5,
  },
  {
    name: "Sophia Lee",
    role: "Content Creator",
    image: "https://randomuser.me/api/portraits/women/29.jpg",
    quote:
      "“This platform turned my messy workflow into a smooth creative process.”",
    rating: 5,
  },
];

const Test = () => {
  const [index, setIndex] = useState(0);

  // Auto-slide every 5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const visibleCount = window.innerWidth < 768 ? 1 : 3;

  const visibleTestimonials = testimonials
    .slice(index, index + visibleCount)
    .concat(
      index + visibleCount > testimonials.length
        ? testimonials.slice(0, (index + visibleCount) % testimonials.length)
        : []
    );

  return (
    <section className="testimonials-section">
      <motion.h2
        className="testimonials-title"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        💬 What Entrepreneurs Say About Us
      </motion.h2>

      <div className="carousel-container">
        <motion.div
          key={index}
          className="carousel-track"
          initial={{ x: 50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: -50, opacity: 0 }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
        >
          {visibleTestimonials.map((item, i) => (
            <motion.div
              key={i}
              className="testimonial-card"
            >
              <img src={item.image} alt={item.name} className="testimonial-img" />
              <p className="testimonial-quote">{item.quote}</p>
              <h3>{item.name}</h3>
              <p className="testimonial-role">{item.role}</p>
              <div className="testimonial-stars">{"⭐".repeat(item.rating)}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <div className="carousel-controls">
        <button
          onClick={() =>
            setIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
          }
        >
          <MoveLeft />
        </button>
        <button
          onClick={() => setIndex((prev) => (prev + 1) % testimonials.length)}
        >
          <MoveRight />
        </button>
      </div>

      <motion.button
        className="cta-button"
        style={{ backgroundColor: "#facc15" }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        🚀 Join the Next Success Story — <span>Book Slot Today!</span>
      </motion.button>
    </section>
  );
};

export default Test;
