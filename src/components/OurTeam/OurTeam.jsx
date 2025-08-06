import Icon01 from "../../../img/ourTeam/Icon01.svg";
import Icon02 from "../../../img/ourTeam/Icon02.svg";
import Icon03 from "../../../img/ourTeam/Icon03.svg";
import Icon04 from "../../../img/ourTeam/Icon04.svg";
import { motion } from "framer-motion";
import "./OurTeam.css";

export default function OurTeam() {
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
      <section className="main__ourTeam ourTeam">
        <motion.img
          src={Icon01}
          alt="Icon"
          className="ourTeam__image img-ourTeam1"
          variants={fadeInVariant(0.2)}
          initial="hidden"
          animate="visible"
        />
        <motion.img
          src={Icon02}
          alt="Icon"
          className="ourTeam__image img-ourTeam2"
          variants={fadeInVariant(0.4)}
          initial="hidden"
          animate="visible"
        />
        <div className="ourTeam__container">
          <motion.h2
            className="ourTeam__title title"
            variants={fadeInVariant(0)}
            initial="hidden"
            animate="visible"
          >
            Our Team
          </motion.h2>
        </div>
        <motion.img
          src={Icon03}
          alt="Icon"
          className="ourTeam__image img-ourTeam3"
          variants={fadeInVariant(0.6)}
          initial="hidden"
          animate="visible"
        />
        <motion.img
          src={Icon04}
          alt="Icon"
          className="ourTeam__image img-ourTeam4"
          variants={fadeInVariant(0.8)}
          initial="hidden"
          animate="visible"
        />
      </section>
    </>
  );
}
