"use client";

import Image from "next/image";

const toppers = [
  {
    name: "Aarav Yadav",
    className: "Class XII",
    percentage: "99.50%",
    stream: "Science",
    rank: "1st",
    image: "https://i.pravatar.cc/300?img=11",
  },
  {
    name: "Ananya Sharma",
    className: "Class XII",
    percentage: "98.75%",
    stream: "Commerce",
    rank: "2nd",
    image: "https://i.pravatar.cc/300?img=47",
  },
  {
    name: "Aditya Singh",
    className: "Class XII",
    percentage: "98.50%",
    stream: "Science",
    rank: "3rd",
    image: "https://i.pravatar.cc/300?img=12",
  },
  {
    name: "Priya Yadav",
    className: "Class XII",
    percentage: "98.25%",
    stream: "Humanities",
    rank: "4th",
    image: "https://i.pravatar.cc/300?img=44",
  },
  {
    name: "Rahul Kumar",
    className: "Class X",
    percentage: "97.80%",
    stream: "General",
    rank: "1st",
    image: "https://i.pravatar.cc/300?img=13",
  },
  {
    name: "Neha Gupta",
    className: "Class X",
    percentage: "97.50%",
    stream: "General",
    rank: "2nd",
    image: "https://i.pravatar.cc/300?img=45",
  },
];

export default function ResultSection() {
  return (
    <section className="bg-[#0756a3] px-5 py-12 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl">

        {/* Heading */}
        <div className="mb-10 text-center">
          <h2 className="text-2xl font-bold tracking-wide text-white sm:text-3xl">
            ACADEMIC ACHIEVERS 2026
          </h2>

          <p className="mt-2 text-sm text-blue-100 sm:text-base">
            Celebrating excellence and outstanding academic performance
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {toppers.map((student) => (
            <div
              key={`${student.name}-${student.rank}`}
              className="
                group
                rounded-xl
                bg-white
                px-6
                py-6
                text-center
                shadow-md
                transition-all
                duration-300
                hover:-translate-y-1
                hover:shadow-2xl
              "
            >
              {/* Student Image */}
              <div className="flex justify-center">
                <div
                  className="
                    relative
                    h-31.25
                    w-31.25
                    overflow-hidden
                    rounded-lg
                    border
                    border-blue-300
                    bg-[#3475b9]
                  "
                >
                  <Image
                    src={student.image}
                    alt={student.name}
                    fill
                    unoptimized
                    className="
                      object-cover
                      transition-transform
                      duration-300
                      group-hover:scale-105
                    "
                  />
                </div>
              </div>

              {/* Name */}
              <h3 className="mt-4 text-lg font-semibold tracking-wide text-[#0756a3]">
                {student.name}
              </h3>

              {/* Class + Percentage */}
              <p className="mt-1 text-[15px] font-semibold text-yellow-500">
                {student.className} • {student.percentage} ({student.stream})
              </p>

              {/* Rank */}
              <p className="mt-2 text-sm text-gray-500">
                Rank {student.rank}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}