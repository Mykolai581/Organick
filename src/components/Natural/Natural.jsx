import "./Natural.css";
import Image01 from "../../../img/natural/Image01.jpg";
import Image02 from "../../../img/natural/Image02.jpg";
import { motion } from "framer-motion";

export default function Natural() {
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
      <section className="main__natural natural">
        <div className="natural__container">
          <motion.div
            className="natural__item"
            variants={fadeInVariant(0.1)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <div className="natural__image">
              <img src={Image01} alt="Image" />
            </div>
            <div className="natural__content">
              <h3 className="natural__top-title top-title natural__top-title1">
                Natural!!
              </h3>
              <h2 className="natural__title">Get Garden Fresh Fruits</h2>
            </div>
          </motion.div>
          <motion.div
            className="natural__item"
            variants={fadeInVariant(0.3)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <div className="natural__image">
              <img src={Image02} alt="Image" />
            </div>
            <div className="natural__content">
              <h3 className="natural__top-title top-title">Offer!!</h3>
              <h2 className="natural__title natural__title2">
                Get 10% off on Vegetables
              </h2>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
