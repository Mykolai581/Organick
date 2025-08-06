import products from "../../components/products.js";
import ProductCart from "../ProductCart/ProductCart.jsx";
import "./ShopItems.css";

export default function ShopItems() {
  return (
    <>
      <section className="main__shop-items shop-items">
        <div className="shop-items__container">
          <div className="shop-items__items">
            {products.slice(0, 12).map((product, index) => (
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
