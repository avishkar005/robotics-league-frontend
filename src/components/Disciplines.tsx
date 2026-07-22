import { motion } from "framer-motion";
import Container from "./ui/Container";
import SectionTitle from "./ui/SectionTitle";

const disciplines = [
  {
    id: "robo-race",
    title: "Robo Race",
    image:
      "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "line-follower",
    title: "Line Follower",
    image:
      "https://images.unsplash.com/photo-1561144257-e32e8efc6c4f?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "rc-racing",
    title: "RC Racing",
    image:
      "https://images.unsplash.com/photo-1517994112540-009c47ea476b?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "drone-racing",
    title: "FPV Drone Racing & Aeromodelling",
    image:
      "https://images.unsplash.com/photo-1508614999368-9260051292e5?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "robo-hockey",
    title: "Robo Hockey",
    image:
      "https://images.unsplash.com/photo-1561154464-82e9adf32764?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "robo-war",
    title: "Robo War",
    image:
      "https://images.unsplash.com/photo-1561156670-e40e0e0e0e0e?q=80&w=800&auto=format&fit=crop",
  },
];

const Disciplines = () => {
  return (
    <section className="relative bg-base-secondary py-20 sm:py-28">
      <Container>
        <SectionTitle eyebrow="Sports" title="Competition Disciplines" />

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {disciplines.map((d, i) => (
            <motion.div
              key={d.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="relative rounded-2xl overflow-hidden border border-soft h-56 group cursor-pointer"
            >
              <img
                src={d.image}
                alt={d.title}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <h3 className="font-heading font-bold uppercase text-lg text-white">
                  {d.title}
                </h3>
                <span className="block w-8 h-[2px] bg-accent-red mt-2 group-hover:w-16 transition-all duration-300" />
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default Disciplines;
