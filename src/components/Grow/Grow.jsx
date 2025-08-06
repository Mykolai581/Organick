import growItems from "../growItems";
import Image from "../../../img/grow/Image.png";
import Button from "../Button/Button";
import Arrow from "../../../img/icons/Arrow.svg";
import { motion } from "framer-motion";
import "./Grow.css";

export default function Grow() {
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
    <section className="main__grow grow">
      <div className="grow__container">
        <motion.h3
          className="grow__top-title top-title"
          variants={fadeInVariant("up", 0.4)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          What we Grow
        </motion.h3>
        <motion.h2
          className="grow__title title"
          variants={fadeInVariant("up", 0.6)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          Better Agriculture for Better Future
        </motion.h2>

        <div className="grow__content-items ">
          <motion.div
            className="grow__items grow__items-first"
            variants={fadeInVariant("left", 0.8)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {growItems.slice(0, 3).map((item) => (
              <div className="grow__item" key={item.title}>
                <img src={item.img} alt="Icon" className="grow__icon" />
                <h2 className="grow__title-second">{item.title}</h2>
                <div className="grow__text">
                  <p>{item.text}</p>
                </div>
              </div>
            ))}
          </motion.div>

          <motion.div
            className="grow__image"
            variants={fadeInVariant("up", 1)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <img src={Image} alt="Image" />
          </motion.div>

          <motion.div
            className="grow__items grow__items-second"
            variants={fadeInVariant("right", 0.8)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {growItems.slice(3, 6).map((item) => (
              <div className="grow__item grow__item-second" key={item.title}>
                <img src={item.img} alt="Icon" className="grow__icon" />
                <h2 className="grow__title-second">{item.title}</h2>
                <div className="grow__text">
                  <p>{item.text}</p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
        <Button
          style={{
            backgroundColor: "#fff",
            color: "#274C5B",
            border: "1px solid #335B6B",
          }}
        >
          Explore More <img src={Arrow} alt="Arrow" />
        </Button>
      </div>
    </section>
  );
}
