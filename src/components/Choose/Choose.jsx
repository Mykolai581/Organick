import { motion } from "framer-motion";
import "./Choose.css";
import Image from "../../../img/choose/Image.png";
import Image01 from "../../../img/choose/Image01.png";
import Image02 from "../../../img/choose/Image02.png";
import Image03 from "../../../img/choose/Image03.png";
import Image04 from "../../../img/choose/Image04.png";
import Arrow from "../../../img/icons/Arrow.svg";
import Button from "../Button/Button.jsx";

export default function Choose() {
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
      <section className="main__choose choose">
        <motion.div
          className="choose__image1 image"
          variants={fadeInVariant(0)}
          initial="hidden"
          animate="visible"
        >
          <img src={Image01} alt="Image" />
        </motion.div>
        <motion.div
          className="choose__image2 image"
          variants={fadeInVariant(0.3)}
          initial="hidden"
          animate="visible"
        >
          <img src={Image02} alt="Image" />
        </motion.div>
        <div className="choose__container">
          <div className="choose__content">
            <motion.h3
              className="choose__top-title top-title"
              variants={fadeInVariant(0)}
              initial="hidden"
              animate="visible"
            >
              100% Natural Food
            </motion.h3>
            <motion.h2
              className="choose__title"
              variants={fadeInVariant(0.2)}
              initial="hidden"
              animate="visible"
            >
              Choose the best healthier way of life
            </motion.h2>
            <Button>
              Explore Now <img src={Arrow} alt="Arrow" />
            </Button>
          </div>
          <motion.div
            className="choose__image3 image"
            variants={fadeInVariant(0.6)}
            initial="hidden"
            animate="visible"
          >
            <img src={Image03} alt="Image" />
          </motion.div>
          <div className="choose__image">
            <img src={Image} alt="Image" />
            <div className="overlay"></div>
          </div>
        </div>

        <motion.div
          className="choose__image4 image"
          variants={fadeInVariant(0.9)}
          initial="hidden"
          animate="visible"
        >
          <img src={Image04} alt="Image" />
        </motion.div>

        <motion.div
          className="choose__image5 image"
          variants={fadeInVariant(1.2)}
          initial="hidden"
          animate="visible"
        >
          <img src={Image03} alt="Image" />
        </motion.div>
      </section>
    </>
  );
}
