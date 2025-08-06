import "./Offer.css";
import { motion } from "framer-motion";
import ProductCart from "../ProductCart/ProductCart.jsx";
import Button from "../Button/Button.jsx";
import Arrow from "../../../img/icons/Arrow.svg";
import products from "../products.js";

export default function Offer() {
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
      <section className="main__offer offer">
        <div className="offer__container">
          <div className="offer__content">
            <div className="offer__info">
              <motion.h3
                className="offer__top-title top-title"
                variants={fadeInVariant(0.3)}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
              >
                Offer
              </motion.h3>
              <motion.h2
                className="offer__title"
                variants={fadeInVariant(0.3)}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
              >
                We Offer Organic For You
              </motion.h2>
            </div>

            <Button>
              View All Product <img src={Arrow} alt="Arrow" />
            </Button>
          </div>
          <div className="products__carts">
            {products.slice(12, 16).map((product, index) => (
              <ProductCart
                key={index}
                name={product.name}
                image={product.image}
                title={product.title}
                price={product.price}
                stars={product.stars}
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
