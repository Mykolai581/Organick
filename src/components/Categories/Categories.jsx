import "./Categories.css";
import Image01 from "../../../img/categories/Image01.jpg";
import Image02 from "../../../img/categories/Image02.jpg";
import Image03 from "../../../img/categories/Image03.jpg";
import { motion } from "framer-motion";

export default function Categories() {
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
      <section className="main__categories categories">
        <div className="categories__container">
          <motion.a
            href="#"
            className="categories__item"
            variants={fadeInVariant(0.2)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <div className="categories__image">
              <img src={Image01} alt="Image" />
            </div>
            <div className="categories__text">Organic Juice</div>
          </motion.a>
          <motion.a
            href="#"
            className="categories__item"
            variants={fadeInVariant(0.4)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <div className="categories__image">
              <img src={Image02} alt="Image" />
            </div>
            <div className="categories__text">Organic Food</div>
          </motion.a>
          <motion.a
            href="#"
            className="categories__item"
            variants={fadeInVariant(0.6)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <div className="categories__image">
              <img src={Image03} alt="Image" />
            </div>
            <div className="categories__text">Nuts Cookis</div>
          </motion.a>
        </div>
      </section>
    </>
  );
}
