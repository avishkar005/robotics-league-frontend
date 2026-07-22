import { motion } from "framer-motion";
import { FaScrewdriverWrench, FaMapLocationDot, FaTrophy, FaUsers } from "react-icons/fa6";
import Container from "./ui/Container";
import SectionTitle from "./ui/SectionTitle";

const steps = [
  {
    id: "step-1",
    step: "Step 1",
    title: "Build Your Team",
    description: "Assemble engineers, pick a discipline, and register your bot.",
    icon: <FaScrewdriverWrench />,
  },
  {
    id: "step-2",
    step: "Step 2",
    title: "Compete Across India",
    description: "Enter regionals across cities and climb the season bracket.",
    icon: <FaMapLocationDot />,
  },
  {
    id: "step-3",
    step: "Step 3",
    title: "Earn National Ranking",
    description: "Every match feeds your verified, career-grade rating.",
    icon: <FaTrophy />,
  },
  {
    id: "step-4",
    step: "Step 4",
    title: "Join the League",
    description: "Top performers enter the national circuit and community.",
    icon: <FaUsers />,
  },
];

const Journey = () => {
  return (
    <section className="relative bg-base py-20 sm:py-28 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(255,75,75,0.08),transparent_60%)]" />
      <Container className="relative">
        <SectionTitle
          eyebrow="User Journey"
          title="Your Path To The League"
          subtitle="From first build to national recognition — four steps, one arena."
          align="center"
        />

        <div className="mt-16 relative">
          {/* connecting line - desktop */}
          <div className="hidden md:block absolute top-9 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-accent-blue/50 to-transparent" />

          <div className="grid md:grid-cols-4 gap-10 md:gap-6 relative">
            {steps.map((s, i) => (
              <motion.div
                key={s.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                className="relative flex md:flex-col items-start md:items-center gap-4 md:gap-0 md:text-center"
              >
                {/* vertical connector - mobile */}
                {i !== steps.length - 1 && (
                  <div className="md:hidden absolute left-9 top-20 bottom-[-2.5rem] w-[2px] bg-accent-blue/30" />
                )}

                <div className="relative shrink-0 w-[76px] h-[76px] rounded-full border-2 border-accent-blue flex items-center justify-center bg-base-card shadow-glowBlue z-10">
                  <span className="text-2xl text-white">{s.icon}</span>
                </div>

                <div className="md:mt-5">
                  <p className="text-accent-red font-heading text-xs font-bold uppercase tracking-widest">
                    {s.step}
                  </p>
                  <h3 className="font-heading font-bold text-base sm:text-lg mt-1 uppercase">
                    {s.title}
                  </h3>
                  <p className="text-gray-500 text-sm mt-2 max-w-[220px] md:mx-auto">
                    {s.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
};

export default Journey;
