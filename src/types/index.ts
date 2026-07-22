export type BadgeVariant = "live" | "upcoming" | "closed" | "default";

export interface NavLink {
  label: string;
  href: string;
}

export interface CompetitionCard {
  id: string;
  title: string;
  subtitle: string;
  date?: string;
  location?: string;
  category?: string;
  status?: string;
  ctaLabel: string;
}

export interface TimelineStep {
  id: string;
  step: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}

export interface FeatureItem {
  id: string;
  number: string;
  title: string;
  description: string;
}

export interface CategoryItem {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  accent: string;
}

export interface DisciplineItem {
  id: string;
  title: string;
  image: string;
}

export interface BenefitItem {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}

export interface LeaderboardRow {
  rank: string;
  name: string;
  score: string;
}

export interface JoinCard {
  id: string;
  title: string;
  description: string;
}

export interface SponsorItem {
  id: string;
  name: string;
}
