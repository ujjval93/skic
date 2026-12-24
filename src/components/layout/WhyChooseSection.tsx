import Image from "next/image";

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
    <section id="school-life" className="frame block-space pair">
      <div>
        <p className="kicker">School life</p>
        <h2>Why choose SKIC?</h2>
        {features.map(({ icon: Icon, title, description }, i) => (
          <details key={title} name="school-life" open={i === 0}>
            <summary>
              <Icon size={20} />
              {title}
            </summary>
            <p>{description}</p>
          </details>
        ))}
      </div>
      <figure className="school-photo">
        <Image
          src="/school-img05.jpeg"
          alt="Students playing together outdoors on campus"
          fill
          sizes="(max-width: 800px) 90vw, 560px"
        />
        <figcaption>Beyond the classroom</figcaption>
      </figure>
    </section>
  );
}
