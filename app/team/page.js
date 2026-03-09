"use client";
import React from "react";
import { motion } from "framer-motion";
import { Linkedin, Mail } from "lucide-react";

const team = [
  {
    name: "Rohan K. Ghadvir",
    role: "Team Lead & Backend Ops",
    image: "/images/Rohan_pic.jpg",
    linkedin: "https://www.linkedin.com/in/rohan-ghadvir",
    email: "rohanghadvir97@gmail.com",
  },
  {
    name: "Nilanjeet S. Gugale",
    role: "Frontend Developer",
    image: "/images/Nilanjeet_Pic.jpg",
    linkedin: "https://www.linkedin.com/in/nilanjeet-gugale",
    email: "nilanjeetgugale@gmail.com",
  },
  {
    name: "Ruturaj S. Gursale",
    role: "Frontend Developer",
    image: "/images/Ruturaj_Pic01.jpg",
    linkedin: "https://www.linkedin.com/in/ruturaj-gursale",
    email: "ruturajgursale@gmail.com",
  },
  {
    name: "Gaurav U. Ghorpade",
    role: "Authorization",
    image: "/images/Gaurav.jpg",
    linkedin: "https://www.linkedin.com/in/gourav-ghorpade-94051a25a",
    email: "gouravghorpade2305@gmail.com",
  },
  {
    name: "Sameer S. Hawal",
    role: "Analyst",
    image: "/images/Sameer.jpg",
    linkedin: "https://www.linkedin.com/in/sameer-hawal",
    email: "sameerhawal08@gmail.com",
  },
];

export default function Team() {
  return (
    <section className="relative min-h-[90vh] w-full bg-linear-to-b from-black via-[#0a0a0a] to-gray-950 text-lime-400 py-24 px-6 overflow-hidden">
      {/* Animated background lines */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10">
          <div className="w-full h-full bg-[radial-gradient(circle_at_20%_20%,#84cc16_0%,transparent_40%),radial-gradient(circle_at_80%_80%,#84cc16_0%,transparent_40%)] animate-pulse" />
        </div>
      </div>

      <div className="max-w-7xl mx-auto text-center relative z-10">
        <motion.h1
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-5xl font-extrabold mb-6 tracking-wide"
        >
          Our Team
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.7 }}
          className="text-lg sm:text-xl text-gray-300 mb-16 max-w-3xl mx-auto"
        >
          A team of innovators united by a vision to simulate and visualize
          smarter code — blending logic, creativity, and performance.
        </motion.p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10 justify-center">
          {team.map((member, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="relative group border border-lime-400 rounded-2xl p-6 bg-linear-to-b from-gray-900/70 to-black/90 hover:from-gray-800/80 hover:to-gray-900 transition-all duration-500 hover:shadow-[0_0_25px_#a3e63580]"
            >
              {/* Animated glow border */}
              <div className="absolute inset-0 rounded-2xl bg-linear-to-br from-lime-400/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 blur-lg transition duration-500"></div>

              <div className="relative z-10 flex flex-col items-center text-center">
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  transition={{ type: "spring", stiffness: 200 }}
                  className="w-24 h-24 rounded-full overflow-hidden border-2 border-lime-400 mb-4"
                >
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover"
                  />
                </motion.div>

                <h2 className="text-xl font-semibold tracking-wide">
                  {member.name}
                </h2>
                <p className="text-gray-400 mb-3">{member.role}</p>

                <div className="flex gap-5 mt-2">
                  <a
                    href={member.linkedin}
                    target="_blank"
                    className="hover:text-white hover:scale-110 transition"
                  >
                    <Linkedin size={22} />
                  </a>
                  <a
                    href={`mailto:${member.email}`}
                    className="hover:text-white hover:scale-110 transition"
                  >
                    <Mail size={22} />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
