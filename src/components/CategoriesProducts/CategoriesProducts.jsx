import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import categoriesProducts from "../categoriesProducts";
import "./CategoriesProducts.css";

export default function CategoriesProducts() {
  const [show, setShow] = useState(false);
  const [isMobile, seIsMobile] = useState(window.innerWidth <= 730);

  useEffect(() => {
    const handleResize = () => {
      seIsMobile(window.innerWidth <= 730);
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const visibleExperts = isMobile
    ? show
      ? categoriesProducts
      : categoriesProducts.slice(0, 1)
    : categoriesProducts;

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
      <section className="main__categories-products categories-products">
        <div className="categories-products__container">
          <motion.h3
            className="categories-products__top-title top-title"
            variants={fadeInVariant(0.2)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            About Us
          </motion.h3>
          <motion.h2
            className="categories-products__title title"
            variants={fadeInVariant(0.4)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            What We Offer for You
          </motion.h2>
          <div
            className={
              show
                ? "categories-products__items active"
                : "categories-products__items"
            }
          >
            {visibleExperts.map((item, index) => (
              <motion.a
                href="#"
                className={
                  show
                    ? "categories-products__item active"
                    : "categories-products__item"
                }
                key={index}
                variants={fadeInVariant(index * 0.4)}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
              >
                <div className="categories-products__image">
                  <img src={item.img} alt={`Image${index}`} />
                </div>
                <div className="categories-products__name">{item.title}</div>
              </motion.a>
            ))}
          </div>

          {isMobile && (
            <motion.button
              className="button"
              style={{ backgroundColor: "#EFD372", color: "#274c5b" }}
              onClick={() => setShow(!show)}
              variants={fadeInVariant(0.8)}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              whileHover={{
                scale: 0.8,
                y: 4,
                backgroundColor: " #cab04f",
              }}
            >
              {show ? "Show less" : "Show more"}
            </motion.button>
          )}
        </div>
      </section>
    </>
  );
}
