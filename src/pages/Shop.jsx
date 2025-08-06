import ShopUs from "../components/ShopUs/ShopUs";
import Footer from "../components/Footer/Footer.jsx";
import ShopItems from "../components/ShopItems/ShopItems.jsx";

export default function Shop() {
  return (
    <>
      <main className="main">
        <ShopUs />
        <ShopItems />
      </main>
      <Footer />
    </>
  );
}
