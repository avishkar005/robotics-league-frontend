import { FormEvent } from "react";
import Container from "./ui/Container";
import Card from "./ui/Card";
import Input from "./ui/Input";
import Button from "./ui/Button";
import SectionTitle from "./ui/SectionTitle";
import { JoinCard } from "@/types";

const cards: JoinCard[] = [
  {
    id: "judge",
    title: "Become a Judge",
    description: "Score matches and shape fair play across the league.",
  },
  {
    id: "volunteer",
    title: "Volunteer",
    description: "Help run regionals and support competing teams on event day.",
  },
  {
    id: "member",
    title: "Community Member",
    description: "Get updates, meetups, and early access to registrations.",
  },
];

const JoinCommunity = () => {
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
  };

  return (
    <section id="join" className="relative bg-base-secondary py-20 sm:py-28">
      <Container>
        <SectionTitle
          eyebrow="Build.Compete.Rank."
          title="Join The Ecosystem"
          subtitle="Pick a role and become part of India's national robotics ecosystem."
        />

        <div className="mt-12 grid md:grid-cols-3 gap-6">
          {cards.map((card, i) => (
            <Card key={card.id} className="p-6" delay={i * 0.1} hover={false}>
              <p className="eyebrow mb-1">{card.title}</p>
              <p className="text-gray-500 text-xs mb-5">{card.description}</p>
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <Input label="Name" name="name" placeholder="Your full name" />
                <Input label="Location" name="location" placeholder="City, State" />
                <Input label="Email" type="email" name="email" placeholder="you@example.com" />
                <Button type="submit" variant="primary" fullWidth>
                  Sign Up
                </Button>
              </form>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default JoinCommunity;
