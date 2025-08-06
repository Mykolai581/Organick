import { motion } from "framer-motion";
import "./ContactUs.css";

export default function ContactUs() {
  const fadeInVariant = (delay = 0) => ({
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { delay, duration: 0.6, ease: "easeOut" },
    },
  });

  return (
    <>
      <section className="main__contactUs contactUs">
        <div className="contactUs__container">
          <motion.h2
            className="contactUs__title"
            variants={fadeInVariant(0)}
            initial="hidden"
            animate="visible"
          >
            Contact Us
          </motion.h2>
        </div>
      </section>
    </>
  );
}
