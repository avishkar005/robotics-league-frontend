import { motion } from "framer-motion";
import { GiRobotGolem } from "react-icons/gi";
import Container from "./ui/Container";
import SectionTitle from "./ui/SectionTitle";

const sponsors = [
  "NIT Delhi",
  "Indian BIT",
  "NIT Silchar",
  "Drivetrain Co.",
  "IIT Bombay",
  "General Robotics",
];

const Sponsors = () => {
  return (
    <section className="relative bg-base py-16 sm:py-20">
      <Container>
        <SectionTitle eyebrow="Backed By" title="Sponsors" align="center" />

        <div className="mt-12 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
          {sponsors.map((name, i) => (
            <motion.div
              key={name}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="flex flex-col items-center justify-center gap-2 grayscale opacity-50 hover:opacity-100 hover:grayscale-0 transition-all duration-300 cursor-pointer"
            >
              <div className="w-14 h-14 rounded-full border border-soft flex items-center justify-center bg-base-card">
                <GiRobotGolem className="text-xl text-gray-300" />
              </div>
              <span className="text-[11px] text-gray-400 text-center">{name}</span>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default Sponsors;
