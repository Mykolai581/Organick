import { motion } from "framer-motion";
import experts from "../../components/experts.js";
import "./TeamExperts.css";

export default function TeamExperts() {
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
      <section className="main__teamExperts teamExperts">
        <div className="teamExperts__container">
          <div className="teamExperts__content">
            <motion.h3
              className="teamExperts__top-title top-title"
              variants={fadeInVariant(0)}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              Team
            </motion.h3>
            <motion.h2
              className="teamExperts__title title"
              variants={fadeInVariant(0.2)}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              Our Organic Experts
            </motion.h2>
            <motion.div
              className="teamExperts__text text"
              variants={fadeInVariant(0.4)}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <p>
                Simply dummy text of the printing and typesetting industry.
                Lorem had ceased to been the industry's standard dummy text ever
                since the 1500s, when an unknown printer took a galley.
              </p>
            </motion.div>
          </div>

          <div className="teamExperts__items">
            {experts.map((expert, index) => (
              <motion.div
                className="teamExperts__item"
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
        </div>
      </section>
    </>
  );
}
