import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import "./AnimatedCounter.css";

export default function AnimatedCounter({
  target = 1000,
  duration = 2000,
  suffix = "",
  title,
}) {
  const ref = useRef();
  const [hasAnimated, setHasAnimated] = useState(false);
  const [count, setCount] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          animateCount();
          setHasAnimated(true);
          observer.disconnect();
        }
      },
      { threshold: 0.6 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  const animateCount = () => {
    let start = 0;
    const step = target / (duration / 16);

    const update = () => {
      start += step;
      if (start < target) {
        setCount(Math.ceil(start));
        requestAnimationFrame(update);
      } else {
        setCount(target);
      }
    };
    requestAnimationFrame(update);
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
    <motion.div
      ref={ref}
      className="count"
      variants={fadeInVariant(0.1)}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
    >
      <div className="count__number">
        {count}
        {suffix}
      </div>
      <div className="count__title">{title}</div>
    </motion.div>
  );
}
