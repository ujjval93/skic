"use client";

import {
  BookOpen,
  UsersRound,
  Sparkles,
  ShieldCheck,
  Trophy,
  House,
} from "lucide-react";

const features = [
  {
    title: "Quality education",
    description:
      "A clear curriculum, regular assessment and teachers who follow up.",
    icon: BookOpen,
  },
  {
    title: "Experienced faculty",
    description: "Teachers who know their subjects and know their students.",
    icon: UsersRound,
  },
  {
    title: "Student-centred learning",
    description:
      "Questions are welcome. Every child is encouraged to think for themselves.",
    icon: Sparkles,
  },
  {
    title: "Strong values",
    description:
      "Discipline, honesty and respect are part of daily school life.",
    icon: ShieldCheck,
  },
  {
    title: "Co-curricular growth",
    description: "Sports, arts and competitions alongside academics.",
    icon: Trophy,
  },
  {
    title: "Safe and supportive",
    description: "A campus where students and parents feel looked after.",
    icon: House,
  },
];

export default function WhyChooseSection() {
  return (
    <section className="frame block-space">
      <p className="kicker">School life</p>
      <h2>Why choose SKIC?</h2>
      <div className="features">
        {features.map(({ icon: Icon, title, description }) => (
          <article key={title}>
            <Icon />
            <div>
              <h3>{title}</h3>
              <p>{description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
