import { motion } from "framer-motion";
import { FaMedal, FaGavel, FaBriefcase, FaBolt, FaUserAstronaut } from "react-icons/fa6";
import Container from "./ui/Container";
import SectionTitle from "./ui/SectionTitle";

const benefits = [
  {
    id: "b1",
    title: "National Recognition",
    description: "Verified rankings recognized across India's robotics circuit.",
    icon: <FaMedal />,
  },
  {
    id: "b2",
    title: "Fair Judging",
    description: "Transparent, AI-assisted scoring for every match.",
    icon: <FaGavel />,
  },
  {
    id: "b3",
    title: "Career Opportunities",
    description: "Bridge the gap between arena victories and top-tier tech placements.",
    icon: <FaBriefcase />,
  },
  {
    id: "b4",
    title: "High-Energy Community",
    description: "Join a nationwide community of elite innovators and robotics athletes.",
    icon: <FaBolt />,
  },
];

const leaderboard = [
  { rank: "01", name: "Player Name", score: "50 8754" },
  { rank: "02", name: "Player Name", score: "22 020" },
  { rank: "03", name: "Player Name", score: "20 030" },
  { rank: "04", name: "Player Name", score: "19 520" },
  { rank: "05", name: "Player Name", score: "15 060" },
  { rank: "06", name: "Player Name", score: "13 855" },
  { rank: "07", name: "Player Name", score: "10 954" },
  { rank: "08", name: "Player Name", score: "9 057" },
];

const Benefits = () => {
  return (
    <section id="benefits" className="relative bg-base py-20 sm:py-28">
      <Container>
        <SectionTitle eyebrow="Why Register?" title="The League Advantage" />

        <div className="mt-12 grid lg:grid-cols-2 gap-12 items-start">
          {/* left list */}
          <div className="flex flex-col gap-6">
            {benefits.map((b, i) => (
              <motion.div
                key={b.id}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="flex items-start gap-4 p-4 rounded-xl border border-soft hover:border-accent-red/40 hover:bg-white/5 transition-all duration-300"
              >
                <div className="w-11 h-11 shrink-0 rounded-lg bg-accent-red/10 flex items-center justify-center text-accent-red text-lg">
                  {b.icon}
                </div>
                <div>
                  <h3 className="font-heading font-bold uppercase text-base">{b.title}</h3>
                  <p className="text-gray-500 text-sm mt-1">{b.description}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* right leaderboard glass card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="relative rounded-2xl border border-accent-blue/20 bg-white/5 backdrop-blur-xl p-6 shadow-glowBlue"
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-heading font-bold uppercase tracking-widest text-accent-blue text-sm">
                Leaderboard
              </h3>
              <FaUserAstronaut className="text-accent-blue" />
            </div>

            <div className="flex flex-col gap-2 max-h-[340px] overflow-y-auto pr-1">
              {leaderboard.map((row, i) => (
                <div
                  key={row.rank}
                  className={`flex items-center justify-between rounded-lg px-3 py-2.5 ${
                    i === 0
                      ? "bg-accent-red/15 border border-accent-red/30"
                      : "bg-white/5 border border-white/5"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`font-heading text-xs font-bold w-6 ${
                        i === 0 ? "text-accent-red" : "text-gray-500"
                      }`}
                    >
                      {row.rank}
                    </span>
                    <span className="w-7 h-7 rounded-full bg-accent-blue/20 flex items-center justify-center text-accent-blue text-xs">
                      <FaUserAstronaut />
                    </span>
                    <span className="text-sm text-gray-200">{row.name}</span>
                  </div>
                  <span className="font-heading text-sm font-bold text-white">
                    {row.score}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
};

export default Benefits;
