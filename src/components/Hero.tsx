import { motion } from "framer-motion";
import { FaBolt, FaPlay } from "react-icons/fa6";
import { GiRobotGolem, GiCarWheel } from "react-icons/gi";
import Container from "./ui/Container";
import Button from "./ui/Button";

const Hero = () => {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-end overflow-hidden bg-base"
    >
      {/* Background arena image + overlay */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?q=80&w=2000&auto=format&fit=crop"
          alt="Robotics arena with dramatic lighting"
          className="w-full h-full object-cover"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-base via-base/80 to-black/60" />
        <div className="absolute inset-0 bg-gradient-to-r from-base/90 via-base/40 to-transparent" />
      </div>

      {/* Live strip */}
      <Container className="relative z-10 pt-24 sm:pt-28">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex justify-end"
        >
          <div className="flex items-center gap-3 bg-base-card/80 border border-soft rounded-full px-4 py-2 backdrop-blur-md">
            <span className="flex items-center gap-1.5 text-accent-red text-xs font-heading font-bold uppercase">
              <span className="w-2 h-2 rounded-full bg-accent-red animate-pulse" />
              Live
            </span>
            <span className="text-gray-300 text-xs hidden sm:inline">
              Episode 14 · Bengaluru Regionals
            </span>
            <button className="text-accent-blue text-xs font-heading font-semibold uppercase tracking-wide hover:underline">
              Watch Live
            </button>
          </div>
        </motion.div>
      </Container>

      {/* Main content */}
      <Container className="relative z-10 pb-16 sm:pb-24 pt-10 sm:pt-16">
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            <h1 className="font-heading font-black uppercase text-4xl sm:text-5xl md:text-6xl leading-[1.05] tracking-tight">
              India's Ultimate
              <br />
              <span className="text-accent-red">Robotics Arena</span>
            </h1>
            <p className="mt-5 text-gray-400 text-base sm:text-lg max-w-md">
              Build. Compete. Rank. The national ecosystem for robotics
              arenas — where student engineers turn circuits into
              championships.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button variant="primary">Create Account</Button>
              <Button variant="secondary">Explore Events</Button>
            </div>

            <div className="mt-10 grid grid-cols-3 gap-6 max-w-md">
              {[
                ["120+", "Events Hosted"],
                ["18K", "Registered Bots"],
                ["32", "Cities Reached"],
              ].map(([num, label]) => (
                <div key={label}>
                  <p className="font-heading text-2xl font-bold text-white">{num}</p>
                  <p className="text-gray-500 text-xs mt-1">{label}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative hidden lg:block h-[420px]"
          >
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-accent-red/10 via-transparent to-accent-blue/10 blur-2xl" />

            <motion.div
              animate={{ y: [0, -14, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-6 right-4 card-surface p-4 w-52 backdrop-blur-md bg-base-card/70"
            >
              <div className="flex items-center gap-2 mb-2">
                <GiRobotGolem className="text-accent-red text-xl" />
                <p className="font-heading text-xs font-semibold uppercase">
                  ARES-04
                </p>
              </div>
              <p className="text-[11px] text-gray-400">Combat Class · Rank #02</p>
              <div className="mt-2 h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                <div className="h-full w-4/5 bg-accent-red rounded-full" />
              </div>
            </motion.div>

            <motion.div
              animate={{ y: [0, 16, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
              className="absolute bottom-10 left-0 card-surface p-4 w-56 backdrop-blur-md bg-base-card/70"
            >
              <div className="flex items-center gap-2 mb-2">
                <GiCarWheel className="text-accent-blue text-xl" />
                <p className="font-heading text-xs font-semibold uppercase">
                  Live Match
                </p>
              </div>
              <p className="text-[11px] text-gray-400">Bengaluru Regionals · Final</p>
              <div className="mt-3 flex items-center justify-between text-xs">
                <span className="text-white font-heading">TITAN</span>
                <span className="text-accent-red font-heading">VS</span>
                <span className="text-white font-heading">ARES</span>
              </div>
            </motion.div>

            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute top-1/3 left-1/4 card-surface p-3 w-40 backdrop-blur-md bg-base-card/70"
            >
              <div className="flex items-center gap-2">
                <FaBolt className="text-accent-red" />
                <p className="text-[11px] text-gray-300">Fair Judging AI</p>
              </div>
            </motion.div>

            <div className="absolute inset-8 rounded-full border border-accent-red/20 animate-[spin_18s_linear_infinite]" />
            <div className="absolute inset-16 rounded-full border border-accent-blue/20 animate-[spin_24s_linear_infinite_reverse]" />
          </motion.div>
        </div>
      </Container>

      <button
        aria-label="Watch live stream"
        className="hidden"
      >
        <FaPlay />
      </button>
    </section>
  );
};

export default Hero;
