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
    description:
      "Teachers who know their subjects and know their students.",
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
    description:
      "Sports, arts and competitions alongside academics.",
    icon: Trophy,
  },
  {
    title: "Safe and supportive",
    description:
      "A campus where students and parents feel looked after.",
    icon: House,
  },
];

const WhyChooseSection = () => {
  return (
    <section className="bg-[#F7F8FA] py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header */}
        <div className="mb-16 max-w-3xl">
          <h2 className="font-(--font-glory) text-4xl tracking-[-0.8px] text-[#132D52] sm:text-5xl lg:text-[56px] lg:leading-[1.1]">
            Why Choose SKIC?
          </h2>

          <p className="mt-6 text-lg leading-8 text-[#526B8D] sm:text-xl">
            What families can expect from us, every school day.
          </p>
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 gap-x-14 gap-y-14 md:grid-cols-2 lg:grid-cols-3 lg:gap-x-16 lg:gap-y-16">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className="flex gap-5"
              >
                {/* Icon */}
                <div className="flex h-18 w-18 shrink-0 items-center justify-center rounded-full bg-[#132D52]">
                  <Icon
                    size={28}
                    strokeWidth={1.8}
                    className="text-[#E8A900]"
                  />
                </div>

                {/* Content */}
                <div className="pt-0.5">
                  <h3 className="text-xl font-semibold leading-7 tracking-[-0.2px] text-[#102B50]">
                    {feature.title}
                  </h3>

                  <p className="mt-1.5 text-[17px] leading-7 text-[#526B8D]">
                    {feature.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseSection;