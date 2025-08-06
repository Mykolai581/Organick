import "./News.css";
import Button from "../Button/Button.jsx";
import Arrow from "../../../img/icons/Arrow.svg";
import Image01 from "../../../img/news/Image01.jpg";
import Image02 from "../../../img/news/Image02.jpg";
import Avatar from "../../../img/icons/Avatar.svg";
import { motion } from "framer-motion";

export default function News() {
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
      <section className="main__news news">
        <div className="news__container">
          <div className="news__content">
            <motion.div
              className="news__info"
              variants={fadeInVariant(0.2)}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <h3 className="news__top-title top-title">News</h3>
              <h2 className="news__title">
                Discover weekly content about organic food, & more
              </h2>
            </motion.div>
            <Button
              style={{ backgroundColor: "#fff", border: "1px solid #274C5B" }}
            >
              More News <img src={Arrow} alt="Arrow" />
            </Button>
          </div>
          <div className="news__items">
            <motion.div
              className="news__item item-news"
              variants={fadeInVariant(0.4)}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <div className="item-news__top-info">25 Nov</div>
              <div className="item-news__image">
                <img src={Image01} alt="Image" />
              </div>
              <div className="item-news__content">
                <div className="item-news__info">
                  <img src={Avatar} alt="Avatar" />
                  By Rachi Card
                </div>
                <h2 className="item-news__title">
                  The Benefits of Vitamin D & How to Get It
                </h2>
                <div className="item-news__text">
                  <p>
                    Simply dummy text of the printing and typesetting industry.
                    Lorem Ipsum
                  </p>
                </div>
                <Button>
                  Read More <img src={Arrow} alt="Arrow" />
                </Button>
              </div>
            </motion.div>
            <motion.div
              className="news__item item-news"
              variants={fadeInVariant(0.6)}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <div className="item-news__top-info">25 Nov</div>
              <div className="item-news__image">
                <img src={Image02} alt="Image" />
              </div>
              <div className="item-news__content">
                <div className="item-news__info">
                  <img src={Avatar} alt="Avatar" />
                  By Rachi Card
                </div>
                <h2 className="item-news__title">
                  Our Favourite Summertime Tommeto
                </h2>
                <div className="item-news__text">
                  <p>
                    Simply dummy text of the printing and typesetting industry.
                    Lorem Ipsum
                  </p>
                </div>
                <Button>
                  Read More <img src={Arrow} alt="Arrow" />
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
