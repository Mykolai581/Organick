import ContactUs from "../components/ContactUs/ContactUs.jsx";
import Location from "../components/Location/Location.jsx";
import WeLove from "../components/WeLove/WeLove.jsx";
import Footer from "../components/Footer/Footer.jsx";

export default function Contact() {
  return (
    <>
      <main className="main">
        <ContactUs />
        <WeLove />
        <Location />
      </main>
      <Footer />
    </>
  );
}
