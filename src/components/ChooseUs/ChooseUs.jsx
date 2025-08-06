import CircleIcon from "../../../img/chooseUs/circleIcon.svg";
import Icon01 from "../../../img/chooseUs/Icon01.svg";
import Icon02 from "../../../img/chooseUs/Icon02.svg";
import Icon03 from "../../../img/chooseUs/Icon03.svg";
import Icon04 from "../../../img/chooseUs/Icon04.svg";
import Image from "../../../img/chooseUs/Image.jpg";
import { motion } from "framer-motion";
import "./ChooseUs.css";

export default function ChooseUs() {
  const items = [
    {
      img: Icon01,
      title: "Return Policy",
      text: "Simply dummy text of the printintypesetting industry.",
    },
    {
      img: Icon02,
      title: "100% Fresh",
      text: "Simply dummy text of the printintypesetting industry.",
    },
    {
      img: Icon03,
      title: "Support 24/7",
      text: "Simply dummy text of the printintypesetting industry.",
    },
    {
      img: Icon04,
      title: "Secured Payment",
      text: "Simply dummy text of the printintypesetting industry.",
    },
  ];

  const fadeInVariant = {
    hidden: { opacity: 0, y: 40 },
    visible: (i = 0) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        delay: i * 0.2,
        ease: "easeOut",
      },
    }),
  };

  return (
    <>
      <section className="main__chooseUs chooseUs">
        <div className="chooseUs__container">
          <motion.div
            className="chooseUs__content"
            variants={fadeInVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <h3 className="chooseUs__top-title top-title">Why Choose us?</h3>
            <h2 className="chooseUs__title title">
              We do not buy from the open market & traders.
            </h2>
            <div className="chooseUs__text text">
              <p>
                Simply dummy text of the printing and typesetting industry.
                Lorem had ceased to been the industry's standard the 1500s, when
                an unknown
              </p>
            </div>
            <div className="chooseUs__items">
              <div className="chooseUs__item item-chooseUs">
                <div className="item-chooseUs__title">
                  <img src={CircleIcon} alt="Icon" /> 100% Natural Product
                </div>
                <div className="item-chooseUs__text text">
                  Simply dummy text of the printing and typesetting industry
                  Lorem Ipsum
                </div>
              </div>

              <div className="chooseUs__item item-chooseUs">
                <div className="item-chooseUs__title">
                  <img src={CircleIcon} alt="Icon" /> Increases resistance
                </div>
                <div className="item-chooseUs__text text">
                  Filling, and temptingly healthy, our Biona Organic Granola
                  with Wild Berries is just the thing
                </div>
              </div>
            </div>
          </motion.div>
          <motion.div
            className="chooseUs__image"
            variants={fadeInVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <img src={Image} alt="Image" />
          </motion.div>
        </div>
        <div className="chooseUs-second__container">
          <div className="chooseUs-second__items">
            {items.map((item, index) => (
              <motion.div
                className="chooseUs-second__item"
                key={index}
                variants={fadeInVariant}
                custom={index}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
              >
                <div className="chooseUs-second__image">
                  <img src={item.img} alt={item.title} />
                </div>
                <div className="chooseUs-second__title">{item.title}</div>
                <div className="chooseUs-second__text text">{item.text}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
