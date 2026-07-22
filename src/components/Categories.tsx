import { FaGears, FaLightbulb, FaWifi, FaBrain, FaArrowRight } from "react-icons/fa6";
import Container from "./ui/Container";
import Card from "./ui/Card";
import SectionTitle from "./ui/SectionTitle";

const categories = [
  {
    id: "mini-makers",
    title: "Mini Makers",
    description: "Where creativity meets logic. Foundational builds for young starters.",
    icon: <FaGears />,
    color: "text-yellow-400",
    ring: "border-yellow-400/30",
  },
  {
    id: "junior-innovators",
    title: "Junior Innovators",
    description: "Engineering & strategy fundamentals for the next generation.",
    icon: <FaLightbulb />,
    color: "text-accent-blue",
    ring: "border-accent-blue/30",
  },
  {
    id: "young-engineers",
    title: "Young Engineers",
    description: "Advanced wireless & autonomous control challenges.",
    icon: <FaWifi />,
    color: "text-accent-red",
    ring: "border-accent-red/30",
  },
  {
    id: "robo-minds",
    title: "Robo Minds",
    description: "Elite professional sports & robotics competition circuit.",
    icon: <FaBrain />,
    color: "text-purple-400",
    ring: "border-purple-400/30",
  },
];

const Categories = () => {
  return (
    <section id="categories" className="relative bg-base py-20 sm:py-28">
      <Container>
        <SectionTitle eyebrow="Programs" title="Categories" />

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat, i) => (
            <Card key={cat.id} className="p-6 group" delay={i * 0.1}>
              <div
                className={`w-14 h-14 rounded-xl border ${cat.ring} bg-white/5 flex items-center justify-center text-2xl ${cat.color} mb-6 group-hover:scale-110 transition-transform duration-300`}
              >
                {cat.icon}
              </div>
              <h3 className="font-heading font-bold uppercase text-base">{cat.title}</h3>
              <p className="text-gray-500 text-sm mt-2 min-h-[40px]">{cat.description}</p>
              <button className="mt-4 flex items-center gap-2 text-accent-red text-xs font-heading font-semibold uppercase tracking-wide group-hover:gap-3 transition-all">
                Learn More <FaArrowRight />
              </button>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default Categories;
