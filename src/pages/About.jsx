import AboutUs from "../components/AboutUs/AboutUs";
import CategoriesProducts from "../components/CategoriesProducts/CategoriesProducts";
import ChooseUs from "../components/ChooseUs/ChooseUs";
import Creative from "../components/Creative/Creative";
import Footer from "../components/Footer/Footer";
import Team from "../components/Team/Team";

export default function About() {
  return (
    <>
      <main className="main">
        <AboutUs />
        <Creative />
        <ChooseUs />
        <Team />
        <CategoriesProducts />
      </main>
      <Footer />
    </>
  );
}
