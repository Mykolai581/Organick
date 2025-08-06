import ServicesUs from "../components/ServicesUs/ServicesUs.jsx";
import Grow from "../components/Grow/Grow.jsx";
import OrganicOnly from "../components/OrganicOnly/OrganicOnly.jsx";
import Footer from "../components/Footer/Footer.jsx";

export default function Services() {
  return (
    <>
      <main className="main">
        <ServicesUs />
        <Grow />
        <OrganicOnly />
      </main>
      <Footer />
    </>
  );
}
