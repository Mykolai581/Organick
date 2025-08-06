import { motion } from "framer-motion";
import Icon from "../../../img/organickOnly/Icon.svg";
import "./OrganicOnly.css";

export default function OrganicOnly() {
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
      <section className="main__organicOnly organicOnly">
        <div className="organicOnly__container">
          <motion.h3
            className="organicOnly__top-title top-title"
            variants={fadeInVariant(0.8)}
            initial="hidden"
            animate="visible"
          >
            Organic Only
          </motion.h3>
          <motion.h2
            className="organicOnly__title title"
            variants={fadeInVariant(1)}
            initial="hidden"
            animate="visible"
          >
            Everyday Fresh & Clean
          </motion.h2>
          <motion.div
            className="organicOnly__text text"
            variants={fadeInVariant(1.2)}
            initial="hidden"
            animate="visible"
          >
            <p>
              Simply dummy text of the printing and typesetting industry. Lorem
              had ceased to been the industry's standard dummy text ever since
              the
            </p>
          </motion.div>
          <a
            href="https://www.youtube.com/watch?v=ZzjqgEw9HxI&t=2s"
            className="organicOnly__link"
          >
            <img src={Icon} alt="Icon" />
          </a>
        </div>
      </section>
    </>
  );
}
