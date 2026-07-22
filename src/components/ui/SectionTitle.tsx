import { motion } from "framer-motion";

interface SectionTitleProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
}

const SectionTitle = ({ eyebrow, title, subtitle, align = "left" }: SectionTitleProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.5 }}
      className={align === "center" ? "text-center mx-auto flex flex-col items-center" : ""}
    >
      {eyebrow && <p className="eyebrow mb-2">{eyebrow}</p>}
      <h2 className="section-title">{title}</h2>
      {subtitle && (
        <p className={`section-sub ${align === "center" ? "mx-auto" : ""}`}>{subtitle}</p>
      )}
    </motion.div>
  );
};

export default SectionTitle;
