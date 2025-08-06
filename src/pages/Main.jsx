import CartProvider from "../components/CartProvider/CartProvider";
import Choose from "../components/Choose/Choose";
import Natural from "../components/Natural/Natural";
import About from "../components/About/About";
import Products from "../components/Products/Products";
import Testimonial from "../components/Testimonial/Testimonial";
import Offer from "../components/Offer/Offer";
import Friendly from "../components/Friendly/Friendly";
import Categories from "../components/Categories/Categories";
import News from "../components/News/News";
import Footer from "../components/Footer/Footer";

export default function Main() {
  return (
    <CartProvider>
      <main className="main">
        <Choose />
        <Natural />
        <About />
        <Products />
        <Testimonial />
        <Offer />
        <Friendly />
        <Categories />
        <News />
      </main>
      <Footer />
    </CartProvider>
  );
}
