import { GiRobotGolem } from "react-icons/gi";
import { FaYoutube, FaInstagram, FaFacebook, FaXTwitter } from "react-icons/fa6";
import Container from "./ui/Container";

const quickLinks = ["Home", "Events", "Programs", "Rankings", "Community"];
const resources = ["Rulebooks", "Judging Criteria", "Team Handbook", "FAQs", "Support"];
const socials = [
  { icon: <FaYoutube />, label: "YouTube" },
  { icon: <FaInstagram />, label: "Instagram" },
  { icon: <FaFacebook />, label: "Facebook" },
  { icon: <FaXTwitter />, label: "X (Twitter)" },
];

const Footer = () => {
  return (
    <footer id="footer" className="relative bg-base-secondary border-t border-soft pt-16 pb-8">
      <Container>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <a href="#hero" className="flex items-center gap-2 mb-4">
              <GiRobotGolem className="text-accent-red text-2xl" />
              <span className="font-heading font-extrabold text-xl">
                BOT<span className="text-accent-red">LEAGUE</span>
              </span>
            </a>
            <p className="text-gray-500 text-sm max-w-xs">
              India's national ecosystem for robotics arenas, rankings, and
              careers.
            </p>
          </div>

          <div>
            <h4 className="font-heading font-bold uppercase text-sm mb-4 text-gray-300">
              Quick Links
            </h4>
            <ul className="flex flex-col gap-2.5">
              {quickLinks.map((l) => (
                <li key={l}>
                  <a
                    href="#"
                    className="text-gray-500 text-sm hover:text-accent-red transition-colors"
                  >
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-bold uppercase text-sm mb-4 text-gray-300">
              Resources
            </h4>
            <ul className="flex flex-col gap-2.5">
              {resources.map((l) => (
                <li key={l}>
                  <a
                    href="#"
                    className="text-gray-500 text-sm hover:text-accent-red transition-colors"
                  >
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-bold uppercase text-sm mb-4 text-gray-300">
              Social Media
            </h4>
            <div className="flex gap-3">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href="#"
                  aria-label={s.label}
                  className="w-10 h-10 rounded-lg border border-soft flex items-center justify-center text-gray-400 hover:text-accent-red hover:border-accent-red/40 transition-colors"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-soft flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-gray-600 text-xs text-center sm:text-left">
            © {new Date().getFullYear()} BotLeague. All rights reserved.
          </p>
          <p className="text-gray-600 text-xs">Build. Compete. Rank.</p>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
