import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { useState } from "react";
import Button from "../Button/Button";
import Logo from "../../../img/Logo.svg";
import Instagram from "../../../img/icons/Instagram.svg";
import FaceBook from "../../../img/icons/FaceBook.svg";
import Twitter from "../../../img/icons/Twitter.svg";
import Pintrest from "../../../img/icons/Pintrest.svg";
import { motion } from "framer-motion";
import "./Footer.css";

const schema = yup.object().shape({
  email: yup
    .string()
    .email("This email is invalid")
    .required("Email is required"),
});

export default function Footer() {
  const [successMessage, setSuccessMessage] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });
  const onSubmit = (data) => {
    const email = data.email;

    setSuccessMessage("You have successfully subscribed!");

    reset();

    setTimeout(() => setSuccessMessage(""), 5000);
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
    <footer className="footer">
      <div className="footer__container">
        <motion.div
          className="footer__subscribe subscribe"
          variants={fadeInVariant(0.3)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.div
            className="title-subscribe"
            variants={fadeInVariant(0.4)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <h2 className="subscribe__title">Subscribe to our Newsletter</h2>
          </motion.div>

          <motion.div
            className="subscribe__body"
            variants={fadeInVariant(0.6)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <form onSubmit={handleSubmit(onSubmit)} className="subscribe__form">
              <input
                {...register("email")}
                type="text"
                className="subscribe__input"
                placeholder="Your Email Address"
              />
              <Button
                style={{
                  padding: "28px 64px",
                  backgroundColor: "#274C5B",
                  color: "#fff",
                }}
                type="submit"
              >
                Subscribe
              </Button>
            </form>

            {errors.email && (
              <div style={{ paddingTop: "10px", color: "red" }}>
                {errors.email.message}
              </div>
            )}

            {successMessage && (
              <div style={{ paddingTop: "10px", color: "green" }}>
                {successMessage}
              </div>
            )}
          </motion.div>
        </motion.div>
        <div className="footer__organick organick">
          <div className="organick__item item-organick-first">
            <h2 className="organick__title">Contact Us</h2>
            <div className="organick__email email">
              <div className="email__title">Email</div>
              <div className="email__link">needhelp@Organia.com</div>
            </div>
            <div className="organick__phone phone">
              <div className="phone__title">Phone</div>
              <div className="phone__link">666 888 888</div>
            </div>
            <div className="organick__address address">
              <div className="address__title">Address</div>
              <div className="address__link">88 road, borklyn street, USA</div>
            </div>
          </div>
          <div className="organick__item item-organick-second">
            <div className="organick__logo">
              <a href="#">
                <img src={Logo} alt="Logo" />
              </a>
            </div>
            <div className="oraganick__text">
              Simply dummy text of the printing and typesetting industry. Lorem
              Ipsum simply dummy text of the printing
            </div>
            <div className="organick__links">
              <a href="#" className="oraganick__link">
                <img src={Instagram} alt="Instagram" />
              </a>
              <a href="#" className="oraganick__link">
                <img src={FaceBook} alt="FaceBook" />
              </a>
              <a href="#" className="oraganick__link">
                <img src={Twitter} alt="Twitter" />
              </a>
              <a href="#" className="oraganick__link">
                <img src={Pintrest} alt="Pintrest" />
              </a>
            </div>
          </div>
          <div className="organick__item item-organick-third">
            <h2 className="organick__title">Utility Pages</h2>
            <div className="organick__page">Style Guide</div>
            <div className="organick__page">404 Not Found</div>
            <div className="organick__page">Password Protected</div>
            <div className="organick__page">Licences</div>
            <div className="organick__page">Changelog</div>
          </div>
        </div>
      </div>
      <div className="footer__bottom-text">
        Copyright © <span>Organick</span>
      </div>
    </footer>
  );
}
