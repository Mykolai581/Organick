import IconLocation from "../../../img/location/Location.svg";
import { motion } from "framer-motion";
import "./Location.css";

export default function Location() {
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
      <section className="main__location location">
        <div className="location__container">
          <motion.div
            className="location__content"
            variants={fadeInVariant(0)}
            initial="hidden"
            animate="visible"
          >
            <motion.h3
              className="location__top-title top-title"
              variants={fadeInVariant(0.1)}
              initial="hidden"
              animate="visible"
            >
              Location
            </motion.h3>
            <motion.h2
              className="location__title title"
              variants={fadeInVariant(0.3)}
              initial="hidden"
              animate="visible"
            >
              Our Farms
            </motion.h2>
            <motion.div
              className="location__text text"
              variants={fadeInVariant(0.5)}
              initial="hidden"
              animate="visible"
            >
              <p>
                Established fact that a reader will be distracted by the
                readable content of a page when looking a layout. The point of
                using.
              </p>
            </motion.div>
            <motion.div
              className="location__item item-location"
              variants={fadeInVariant(0.7)}
              initial="hidden"
              animate="visible"
            >
              <img src={IconLocation} alt="IconLocation" />
              <div className="item-location__content">
                <div className="item-location__title">New York, USA:</div>
                <div className="item-location__info">
                  299 Park Avenue New York, New York 10171
                </div>
              </div>
            </motion.div>
            <motion.div
              className="location__item item-location"
              variants={fadeInVariant(0.9)}
              initial="hidden"
              animate="visible"
            >
              <img src={IconLocation} alt="IconLocation" />
              <div className="item-location__content">
                <div className="item-location__title">London, UK:</div>
                <div className="item-location__info">
                  30 Stamford Street, London SE1 9LQ
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
