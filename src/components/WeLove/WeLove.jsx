import Image from "../../../img/weLove/Image.jpg";
import Icon01 from "../../../img/weLove/Icon01.svg";
import Icon02 from "../../../img/weLove/Icon02.svg";
import Instagram from "../../../img/icons/Instagram.svg";
import FaceBook from "../../../img/icons/FaceBook.svg";
import Twitter from "../../../img/icons/Twitter.svg";
import Pintrest from "../../../img/icons/Pintrest.svg";
import { motion } from "framer-motion";
import "./WeLove.css";

export default function WeLove() {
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
      <section className="main__weLove weLove">
        <div className="weLove__container">
          <motion.div
            className="weLove__image"
            variants={fadeInVariant(0.4)}
            initial="hidden"
            animate="visible"
          >
            <img src={Image} alt="Image" loading="lazy" />
          </motion.div>
          <motion.div
            className="weLove__content"
            initial="hidden"
            animate="visible"
          >
            <motion.h2
              className="weLove__title title"
              variants={fadeInVariant(0.6)}
              initial="hidden"
              animate="visible"
            >
              We'd love to talk about how we can work together.
            </motion.h2>
            <motion.div
              className="weLove__text text"
              variants={fadeInVariant(0.8)}
              initial="hidden"
              animate="visible"
            >
              <p>
                Simply dummy text of the printing and typesetting industry.
                Lorem had ceased to been the industry's standard dummy text ever
                since the 1500s, when an unknown printer took a galley.
              </p>
            </motion.div>
            <motion.div
              className="weLove__item item-weLove"
              variants={fadeInVariant(1)}
              initial="hidden"
              animate="visible"
            >
              <div className="item-weLove__icon">
                <img src={Icon01} alt="Icon" />
              </div>
              <div className="item-weLove__content">
                <div className="item-weLove__title">Massege</div>
                <div className="item-weLove__info">support@organic.com</div>
              </div>
            </motion.div>
            <motion.div
              className="weLove__item item-weLove weLove__item--second"
              variants={fadeInVariant(1.2)}
              initial="hidden"
              animate="visible"
            >
              <div className="item-weLove__icon">
                <img src={Icon02} alt="Icon" />
              </div>
              <div className="item-weLove__content">
                <div className="item-weLove__title">Contact Us</div>
                <div className="item-weLove__info">+01 123 456 789</div>
              </div>
            </motion.div>
            <motion.div
              className="organick__links weLove__links"
              variants={fadeInVariant(2)}
              initial="hidden"
              animate="visible"
            >
              <a href="#" className="oraganick__link">
                <img src={Instagram} alt="Instagram" />
              </a>
              <a href="#" className="oraganick__link">
                <img src={FaceBook} alt="FaceBook" />
              </a>
              <a href="#" className="oraganick__link">
                <img src={Twitter} alt="Twitter" />
              </a>
              <a href="#" className="oraganick__link">
                <img src={Pintrest} alt="Pintrest" />
              </a>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
