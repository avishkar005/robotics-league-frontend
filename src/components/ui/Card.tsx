import { ReactNode } from "react";
import { motion } from "framer-motion";

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  delay?: number;
}

const Card = ({ children, className = "", hover = true, delay = 0 }: CardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay }}
      whileHover={hover ? { y: -6 } : undefined}
      className={`card-surface transition-all duration-300 ${
        hover ? "hover:border-accent-red/40 hover:shadow-glow" : ""
      } ${className}`}
    >
      {children}
    </motion.div>
  );
};

export default Card;
