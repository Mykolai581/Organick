import { useEffect, useState } from "react";
import Image from "../../../img/testimonial/Image.jpg";
import Icon from "../../../img/testimonial/Icon.svg";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import AnimatedCounter from "../AnimatedCounter/AnimatedCounter";
import "./Testimonial.css";
import { motion } from "framer-motion";

export default function Testimonial() {
  const [isMobile, setIsMobile] = useState(window.innerWidth < 1100);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 1100);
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

  return (
    <>
      <section
        className="main__testimonial testimonial"
        style={{ backgroundImage: isMobile ? "none" : `url(${Image})` }}
      >
        <div className="testimonial__container">
          <motion.h3
            className="testimonial__top-title top-title"
            variants={fadeInVariant(0.2)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            Testimonial
          </motion.h3>
          <motion.h2
            className="testimonial__title"
            variants={fadeInVariant(0.3)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            What Our Customer Saying?
          </motion.h2>
          <div className="testimonial__slider slider">
            <Swiper
              spaceBetween={100}
              slidesPerView={1}
              pagination={{ clickable: true }}
              modules={[Pagination]}
            >
              <SwiperSlide>
                <motion.div
                  className="slider__item item"
                  variants={fadeInVariant(0.6)}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                >
                  <div className="item__icon">
                    <img src={Icon} alt="Icon" />
                  </div>
                  <div className="item__stars">☆☆☆☆☆</div>
                  <div className="item__text">
                    Simply dummy text of the printing and typesetting industry.
                    Lorem Ipsum simply dummy text of the printing and
                    typesetting industry. Lorem Ipsum has been.
                  </div>
                  <div className="item__name">Sara Taylor</div>
                  <div className="item__info">Consumer</div>
                </motion.div>
              </SwiperSlide>
              <SwiperSlide>
                <motion.div
                  className="slider__item item"
                  variants={fadeInVariant(0.6)}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                >
                  <div className="item__icon">
                    <img src={Icon} alt="Icon" />
                  </div>
                  <div className="item__stars">☆☆☆☆☆</div>
                  <div className="item__text">
                    <p>
                      Rem officiis commodi eum expedita suscipit quae adipisci
                      corporis corrupti quam libero dolorem eius consectetur
                      molestiae in molestias, itaque ad.
                    </p>
                  </div>
                  <div className="item__name">Josefina Taylor</div>
                  <div className="item__info">Consumer</div>
                </motion.div>
              </SwiperSlide>
              <SwiperSlide>
                <motion.div
                  className="slider__item item"
                  variants={fadeInVariant(0.6)}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                >
                  <div className="item__icon">
                    <img src={Icon} alt="Icon" />
                  </div>
                  <div className="item__stars">☆☆☆☆☆</div>
                  <div className="item__text">
                    <p>
                      Simply dummy text of the printing and typesetting
                      industry. Lorem Ipsum simply dummy text of the printing
                      and typesetting industry. Lorem Ipsum has been.
                    </p>
                  </div>
                  <div className="item__name">Sara Taylor</div>
                  <div className="item__info">Consumer</div>
                </motion.div>
              </SwiperSlide>
            </Swiper>
          </div>

          <div className="testimonial__counts">
            <AnimatedCounter target={100} suffix="%" title={"Organic"} />
            <AnimatedCounter target={285} title={"Active Product"} />
            <AnimatedCounter
              target={350}
              suffix="+"
              title={"Organic Orchads"}
            />
            <AnimatedCounter
              target={25}
              suffix="+"
              title={"Years of Farming"}
            />
          </div>
        </div>
      </section>
    </>
  );
}
