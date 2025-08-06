import Image01 from "../../../img/choose/Image01.png";
import Image02 from "../../../img/choose/Image02.png";
import Image03 from "../../../img/choose/Image03.png";
import Image05 from "../../../img/choose/Image05.png";
import "./ServicesUs.css";
import { motion } from "framer-motion";

export default function ServicesUs() {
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
      <section className="main__servicesUs servicesUs">
        <motion.div
          className="aboutUs__image1 image-aboutUs shopUs-image1"
          variants={fadeInVariant(0)}
          initial="hidden"
          animate="visible"
        >
          <img src={Image01} alt="Image" />
        </motion.div>
        <motion.div
          className="aboutUs__image5 image-aboutUs"
          variants={fadeInVariant(0.4)}
          initial="hidden"
          animate="visible"
        >
          <img src={Image05} alt="Image" />
        </motion.div>
        <motion.div
          className="title-aboutUs"
          variants={fadeInVariant(0.1)}
          initial="hidden"
          animate="visible"
        >
          <h1 className="aboutUs__title">Services</h1>
        </motion.div>

        <motion.div
          className="aboutUs__image2 image-aboutUs"
          variants={fadeInVariant(0.2)}
          initial="hidden"
          animate="visible"
        >
          <img src={Image02} alt="Image" />
        </motion.div>
        <motion.div
          className="aboutUs__image3 image-aboutUs"
          variants={fadeInVariant(0.6)}
          initial="hidden"
          animate="visible"
        >
          <img src={Image03} alt="Image" />
        </motion.div>
      </section>
    </>
  );
}
