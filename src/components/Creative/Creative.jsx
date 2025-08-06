import Image from "../../../img/creative/Image.png";
import Tractor from "../../../img/creative/Tractor.svg";
import ChemicalPlant from "../../../img/creative/Chemical Plant.svg";
import Arrow from "../../../img/icons/Arrow.svg";
import { motion } from "framer-motion";
import "./Creative.css";
import Button from "../Button/Button";

export default function Creative() {
  const fadeInVariant = (direction = "up", delay = 0) => {
    const variants = {
      hidden: { opacity: 0 },
      visible: {
        opacity: 1,
        transition: { delay, duration: 0.6, ease: "easeOut" },
      },
    };

    switch (direction) {
      case "left":
        variants.hidden.x = -60;
        variants.visible.x = 0;
        break;
      case "right":
        variants.hidden.x = 60;
        variants.visible.x = 0;
        break;
      case "up":
        variants.hidden.y = 40;
        variants.visible.y = 0;
        break;
      case "down":
        variants.hidden.y = -40;
        variants.visible.y = 0;
        break;
    }

    return variants;
  };
  return (
    <>
      <section className="main__creative creative">
        <div className="creative__container">
          <motion.div
            className="creative__image"
            variants={fadeInVariant("left", 0.4)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <img src={Image} alt="Image" />
          </motion.div>
          <motion.div
            className="creative__content"
            variants={fadeInVariant("right", 0.4)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.h3
              className="creative__top-title top-title"
              variants={fadeInVariant("down", 0.6)}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              About Us
            </motion.h3>
            <motion.h2
              className="creative__title title"
              variants={fadeInVariant("down", 0.8)}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              We do Creative Things for Success
            </motion.h2>
            <div className="creative__text text">
              <motion.p
                variants={fadeInVariant("down", 0.8)}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
              >
                Simply dummy text of the printing and typesetting industry.
                Lorem had ceased to been the industry's standard dummy text ever
                since the 1500s, when an unknown printer took a galley.{" "}
              </motion.p>

              <motion.p
                variants={fadeInVariant("down", 0.9)}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
              >
                Simply dummy text of the printing and typesetting industry.
                Lorem had ceased to been the industry's standard dummy text ever
                since the 1500s, when an unknown printer took a galley.
              </motion.p>
            </div>
            <motion.div
              className="creative__items"
              variants={fadeInVariant("down", 0.6)}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <div className="creative__item">
                <img src={Tractor} alt="Tractor" />
                <p> Modern Agriculture Equipment</p>
              </div>
              <div className="creative__item">
                <img src={ChemicalPlant} alt="ChemicalPlant" />
                <p> No growth hormones are used</p>
              </div>
            </motion.div>
            <Button style={{ color: "#fff", backgroundColor: "#274C5B" }}>
              Explore More <img src={Arrow} alt="Arrow" />
            </Button>
          </motion.div>
        </div>
      </section>
    </>
  );
}
