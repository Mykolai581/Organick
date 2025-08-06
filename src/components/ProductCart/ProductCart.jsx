import useCart from "../CartProvider/useCart.js";
import "./ProductCart.css";
import { motion } from "framer-motion";

export default function ProductCart({ name, title, image, price, stars }) {
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart({ name, title, image, price, stars });
  };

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
      <motion.div
        className="item__cart cart"
        onClick={handleAddToCart}
        variants={fadeInVariant(0.2)}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <div className="cart__name">{name}</div>
        <div className="cart__image">
          <img src={image} alt="Image" />
        </div>
        <div className="cart__content">
          <div className="cart__title">{title}</div>
          <div className="cart__info">
            <div className="cart__price">
              <span>$20.20</span>
              {price}
            </div>
            <div className="cart__stars">{stars}</div>
          </div>
        </div>
      </motion.div>
    </>
  );
}
