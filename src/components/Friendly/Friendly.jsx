import "./Friendly.css";
import Image from "../../../img/friendly/Image.jpg";
import { motion } from "framer-motion";

export default function Friendly() {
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
      <section className="main__friendly friendly">
        <div className="friendly__container">
          <motion.div
            className="friendly__image"
            variants={fadeInVariant("left", 0.2)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <img src={Image} alt="Image" />
          </motion.div>
          <motion.div
            className="friendly__content"
            variants={fadeInVariant("right", 0.4)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <h3 className="friendly__top-title top-title">Eco Friendly</h3>
            <h2 className="friendly__title">
              Econis is a Friendly Organic Store
            </h2>
            <div className="friendly__item-text item-text item-text-first">
              <h4 className="item-text__title">Start with Our Company First</h4>
              <div className="item-text__text">
                <p>
                  Sed ut perspiciatis unde omnis iste natus error sit voluptat
                  accusantium doloremque laudantium. Sed ut perspiciatis.
                </p>
              </div>
            </div>
            <div className="friendly__item-text item-text item-text-second">
              <h4 className="item-text__title">Learn How to Grow Yourself</h4>
              <div className="item-text__text">
                <p>
                  Sed ut perspiciatis unde omnis iste natus error sit voluptat
                  accusantium doloremque laudantium. Sed ut perspiciatis.
                </p>
              </div>
            </div>
            <div className="friendly__item-text item-text item-text-third">
              <h4 className="item-text__title">Farming Strategies of Today</h4>
              <div className="item-text__text">
                <p>
                  Sed ut perspiciatis unde omnis iste natus error sit voluptat
                  accusantium doloremque laudantium. Sed ut perspiciatis.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
