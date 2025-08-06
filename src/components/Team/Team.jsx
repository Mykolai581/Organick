import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import experts from "../experts";
import "./Team.css";

export default function Team() {
  const [show, setShow] = useState(false);
  const [isMobile, seIsMobile] = useState(window.innerWidth <= 954);

  useEffect(() => {
    const handleResize = () => {
      seIsMobile(window.innerWidth <= 954);
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const fadeInVariant = (delay = 0) => ({
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { delay, duration: 0.6, ease: "easeOut" },
    },
  });

  const visibleExperts = isMobile
    ? show
      ? experts
      : experts.slice(0, 1)
    : experts;

  return (
    <>
      <section className="main__team team">
        <div className="team__container">
          <div className="team__content">
            <motion.h3
              className="team__top-title top-title"
              variants={fadeInVariant(0.2)}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              Team
            </motion.h3>
            <motion.h2
              className="team__title title"
              variants={fadeInVariant(0.4)}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              Our Organic Experts
            </motion.h2>
            <motion.div
              className="team__text text"
              variants={fadeInVariant(0.6)}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              Simply dummy text of the printing and typesetting industry. Lorem
              had ceased to been the industry's standard dummy text ever since
              the 1500s, when an unknown printer took a galley.
            </motion.div>
          </div>
          <div className={show ? "team__items active" : "team__items"}>
            {visibleExperts.slice(0, 3).map((expert, index) => (
              <motion.div
                className={show ? "team__item active" : "team__item"}
                key={index}
                variants={fadeInVariant(index * 0.2)}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
              >
                <div className="team__image">
                  <img src={expert.img} alt={expert.name} />
                </div>
                <div className="team__info">
                  <h2 className="team__name">{expert.name}</h2>
                  <div className="team__profession">
                    <h3 className="profession-team">{expert.profession}</h3>
                    <div className="team__links">
                      <a href="#" className="team__link">
                        <img src={expert.facebook} alt="FaceBook" />
                      </a>
                      <a href="#" className="team__link">
                        <img src={expert.instagram} alt="Instagram" />
                      </a>
                      <a href="#" className="team__link">
                        <img src={expert.twitter} alt="Twitter" />
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
          {isMobile && (
            <motion.button
              className="button"
              onClick={() => setShow(!show)}
              variants={fadeInVariant(0.8)}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              whileHover={{
                scale: 0.8,
                y: 4,
              }}
            >
              {show ? "Show less" : "Show more"}
            </motion.button>
          )}
        </div>
      </section>
    </>
  );
}
