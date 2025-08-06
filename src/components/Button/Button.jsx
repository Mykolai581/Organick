import "./Button.css";
import { motion } from "framer-motion";

export default function Button({ children, icon, style, ...props }) {
  const fadeInVariant = (delay = 0) => ({
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { delay, duration: 0.6, ease: "easeOut" },
    },
  });

  return (
    <>
      <motion.button
        style={style}
        className="button-element"
        {...props}
        variants={fadeInVariant(0.3)}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        whileHover={{
          scale: 0.8,
          y: 4,
        }}
      >
        {children}
        {icon && <img src={icon} alt="icon" />}
      </motion.button>
    </>
  );
}
