import { FaLocationDot, FaCalendarDays } from "react-icons/fa6";
import Container from "./ui/Container";
import Card from "./ui/Card";
import Badge from "./ui/Badge";
import Button from "./ui/Button";
import SectionTitle from "./ui/SectionTitle";

const bracket = [
  ["Team Vanguard", "Team Ironclad"],
  ["Team Nova", "Team Circuit"],
];

const upcoming = [
  {
    id: "evt-mumbai",
    city: "Event in Mumbai",
    date: "11/11/25",
    location: "BKC, Mumbai",
    category: "Combat Robotics",
  },
  {
    id: "evt-delhi",
    city: "Event in Delhi",
    date: "24/11/25",
    location: "Pragati Maidan",
    category: "Line Follower",
  },
];

const pastResults = [
  { id: "p1", title: "Bengaluru Regionals", note: "Season 3 · Grand Final" },
  { id: "p2", title: "Chennai Circuit Cup", note: "Season 3 · Semifinal" },
  { id: "p3", title: "Pune Sprint Series", note: "Season 2 · Grand Final" },
];

const Competitions = () => {
  return (
    <section id="competitions" className="relative bg-base-secondary py-20 sm:py-28">
      <Container>
        <SectionTitle
          eyebrow="Live Now"
          title="Competitions & Events"
          subtitle="Track ongoing battles, register for upcoming regionals, and revisit championship history."
        />

        <div className="mt-12 grid lg:grid-cols-3 gap-6">
          {/* Live Now */}
          <Card className="p-6 flex flex-col" delay={0}>
            <div className="flex items-center justify-between mb-1">
              <p className="eyebrow">Live Now</p>
            </div>
            <div className="flex items-center justify-between">
              <h3 className="font-heading text-lg font-bold">Bengaluru Regionals</h3>
              <Badge variant="live">Ongoing</Badge>
            </div>
            <p className="text-gray-500 text-xs mt-1 mb-6">Combat League · Round of 8</p>

            <div className="flex-1 flex flex-col justify-center gap-6">
              {bracket.map((pair, i) => (
                <div key={i} className="relative flex flex-col gap-2">
                  {pair.map((team) => (
                    <div
                      key={team}
                      className="bg-white/5 border border-soft rounded-lg px-3 py-2 text-xs text-gray-300"
                    >
                      {team}
                    </div>
                  ))}
                </div>
              ))}
              <div className="bg-accent-red/10 border border-accent-red/30 rounded-lg px-3 py-2 text-xs text-center text-accent-red font-heading font-semibold uppercase">
                Winner advances to Final
              </div>
            </div>
          </Card>

          {/* Upcoming */}
          <Card className="p-6 flex flex-col gap-4" delay={0.1} hover={false}>
            <p className="eyebrow">Upcoming</p>
            {upcoming.map((evt) => (
              <div
                key={evt.id}
                className="bg-white/5 border border-soft rounded-xl p-4 hover:border-accent-blue/40 hover:-translate-y-1 transition-all duration-300"
              >
                <h4 className="font-heading font-bold text-base">{evt.city}</h4>
                <div className="mt-3 grid grid-cols-2 gap-y-2 text-xs text-gray-400">
                  <div>
                    <p className="flex items-center gap-1 text-gray-500">
                      <FaCalendarDays /> Date
                    </p>
                    <p className="text-white mt-0.5">{evt.date}</p>
                  </div>
                  <div>
                    <p className="flex items-center gap-1 text-gray-500">
                      <FaLocationDot /> Location
                    </p>
                    <p className="text-white mt-0.5">{evt.location}</p>
                  </div>
                  <div className="col-span-2">
                    <p className="text-gray-500">Category</p>
                    <p className="text-white mt-0.5">{evt.category}</p>
                  </div>
                </div>
                <Button variant="primary" fullWidth className="mt-4 !py-2.5">
                  Register
                </Button>
              </div>
            ))}
          </Card>

          {/* Past Results */}
          <Card className="p-6" delay={0.2} hover={false}>
            <p className="eyebrow mb-1">Past Results</p>
            <div className="mt-4 divide-y divide-soft">
              {pastResults.map((res) => (
                <div key={res.id} className="py-4 first:pt-0">
                  <h4 className="font-heading font-bold text-base">{res.title}</h4>
                  <p className="text-gray-500 text-xs mt-1">{res.note}</p>
                </div>
              ))}
            </div>
            <Button variant="secondary" fullWidth className="mt-2 !py-2.5">
              View All Results
            </Button>
          </Card>
        </div>
      </Container>
    </section>
  );
};

export default Competitions;
