import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Competitions from "@/components/Competitions";
import Journey from "@/components/Journey";
import About from "@/components/About";
import Categories from "@/components/Categories";
import Disciplines from "@/components/Disciplines";
import Benefits from "@/components/Benefits";
import JoinCommunity from "@/components/JoinCommunity";
import Sponsors from "@/components/Sponsors";
import Footer from "@/components/Footer";

const Home = () => {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Competitions />
        <Journey />
        <About />
        <Categories />
        <Disciplines />
        <Benefits />
        <JoinCommunity />
        <Sponsors />
      </main>
      <Footer />
    </>
  );
};

export default Home;
