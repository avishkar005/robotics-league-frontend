import { FaLayerGroup, FaFingerprint, FaChartLine, FaBriefcase } from "react-icons/fa6";
import Container from "./ui/Container";
import Card from "./ui/Card";
import SectionTitle from "./ui/SectionTitle";

const features = [
  {
    id: "f1",
    number: "01",
    title: "Structured Events",
    description: "From one-off meets to a year-round competitive season.",
    icon: <FaLayerGroup />,
  },
  {
    id: "f2",
    number: "02",
    title: "Digital Identity",
    description: "Your professional robotics legacy, tracked and verified.",
    icon: <FaFingerprint />,
  },
  {
    id: "f3",
    number: "03",
    title: "National Ranking",
    description: "Benchmark your skills against the best engineers in India.",
    icon: <FaChartLine />,
  },
  {
    id: "f4",
    number: "04",
    title: "Career Pathway",
    description: "Turning arena victories into real-world industry opportunities.",
    icon: <FaBriefcase />,
  },
];

const About = () => {
  return (
    <section id="about" className="relative bg-base-secondary py-20 sm:py-28">
      <Container>
        <SectionTitle title="What is BotLeague?" />

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f, i) => (
            <Card key={f.id} className="p-6" delay={i * 0.1}>
              <div className="flex items-start justify-between mb-6">
                <span className="text-4xl text-accent-red">{f.icon}</span>
                <span className="font-heading text-2xl font-bold text-white/10">
                  {f.number}
                </span>
              </div>
              <h3 className="font-heading font-bold text-lg uppercase">{f.title}</h3>
              <p className="text-gray-500 text-sm mt-2">{f.description}</p>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default About;
