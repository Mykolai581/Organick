import "./About.css";
import Image from "../../../img/about/Image.png";
import Image01 from "../../../img/about/Image01.svg";
import Image02 from "../../../img/about/Image02.svg";
import Button from "../Button/Button";
import Arrow from "../../../img/icons/Arrow.svg";
import { motion } from "framer-motion";

export default function About() {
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
      <section className="main__about about">
        <div className="about__container">
          <motion.div
            className="about__image"
            variants={fadeInVariant(0.2)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <img src={Image} alt="Image" />
          </motion.div>
          <div className="about__content">
            <motion.h3
              className="about__top-title top-title"
              variants={fadeInVariant(0.3)}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              About Us
            </motion.h3>
            <motion.h2
              className="about__title"
              variants={fadeInVariant(0.5)}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              We Believe in Working Accredited Farmers
            </motion.h2>
            <motion.div
              className="about__text"
              variants={fadeInVariant(0.7)}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <p>
                Simply dummy text of the printing and typesetting industry.
                Lorem had ceased to been the industry's standard dummy text ever
                since the 1500s, when an unknown printer took a galley.
              </p>
            </motion.div>
            <motion.div
              className="about__item item-about"
              variants={fadeInVariant(0.9)}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <div className="item-about__image">
                <img src={Image01} alt="Image" />
              </div>
              <div className="item-about__content">
                <h2 className="item-about__title">Organic Foods Only</h2>
                <div className="item-about__text">
                  <p>
                    Simply dummy text of the printing and typesetting industry.
                    Lorem Ipsum
                  </p>
                </div>
              </div>
            </motion.div>
            <motion.div
              className="about__item item-about about__item--second"
              variants={fadeInVariant(0.9)}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <div className="item-about__image">
                <img src={Image02} alt="Image" />
              </div>
              <div className="item-about__content">
                <h2 className="item-about__title">Quality Standards</h2>
                <div className="item-about__text">
                  <p>
                    Simply dummy text of the printing and typesetting industry.
                    Lorem Ipsum
                  </p>
                </div>
              </div>
            </motion.div>
            <Button style={{ color: "#fff", backgroundColor: "#274C5B" }}>
              Shop Now <img src={Arrow} alt="Arrow" />
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
