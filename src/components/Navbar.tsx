import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HiMenu, HiX } from "react-icons/hi";
import { GiRobotGolem } from "react-icons/gi";
import Container from "./ui/Container";
import Button from "./ui/Button";
import { NavLink } from "@/types";

const navLinks: NavLink[] = [
  { label: "Home", href: "#hero" },
  { label: "Events", href: "#competitions" },
  { label: "Programs", href: "#categories" },
  { label: "Community", href: "#join" },
  { label: "Rankings", href: "#benefits" },
  { label: "Contact", href: "#footer" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-base/90 backdrop-blur-md border-b border-soft shadow-lg"
          : "bg-gradient-to-b from-black/60 to-transparent"
      }`}
    >
      <Container className="flex items-center justify-between h-16 sm:h-20">
        <a href="#hero" className="flex items-center gap-2 shrink-0">
          <GiRobotGolem className="text-accent-red text-2xl sm:text-3xl" />
          <span className="font-heading font-extrabold text-lg sm:text-2xl tracking-wide">
            BOT<span className="text-accent-red">LEAGUE</span>
          </span>
        </a>

        <nav className="hidden lg:flex items-center gap-8" aria-label="Primary navigation">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="font-heading text-sm uppercase tracking-wide text-gray-300 hover:text-accent-red transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <Button variant="ghost" className="!py-2.5">
            Login
          </Button>
          <Button variant="primary" className="!py-2.5">
            Register Now
          </Button>
        </div>

        <button
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
          className="lg:hidden text-2xl text-white p-2"
        >
          {open ? <HiX /> : <HiMenu />}
        </button>
      </Container>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden overflow-hidden bg-base/95 backdrop-blur-md border-b border-soft"
          >
            <Container className="flex flex-col gap-1 py-4">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="font-heading text-sm uppercase tracking-wide text-gray-300 hover:text-accent-red py-3 border-b border-soft/60"
                >
                  {link.label}
                </a>
              ))}
              <div className="flex gap-3 mt-4">
                <Button variant="ghost" fullWidth>
                  Login
                </Button>
                <Button variant="primary" fullWidth>
                  Register
                </Button>
              </div>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
