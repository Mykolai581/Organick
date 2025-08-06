import "./Products.css";
import products from "../products";
import ProductCart from "../ProductCart/ProductCart";
import Button from "../Button/Button.jsx";
import { motion } from "framer-motion";
import Arrow from "../../../img/icons/Arrow.svg";

export default function Products() {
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
      <section className="main__products products">
        <div className="products__container">
          <motion.h3
            className="products__top-title top-title"
            variants={fadeInVariant(0.1)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            Categories
          </motion.h3>
          <motion.h2
            className="products__title"
            variants={fadeInVariant(0.2)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            Our Products
          </motion.h2>
          <div className="products__carts">
            {products.slice(0, 8).map((product, index) => (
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
          <Button
            style={{
              backgroundColor: "#274C5B",
              maxWidth: 220,
              color: "#fff",
            }}
          >
            Load More <img src={Arrow} alt="Arrow" />
          </Button>
        </div>
      </section>
    </>
  );
}
