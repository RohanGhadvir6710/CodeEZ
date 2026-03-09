"use client";
import { useSession, signOut } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { motion } from "framer-motion";
import { LogOut, Code2, Star, Activity, Settings } from "lucide-react";

export default function Dashboard() {
  const { data: session, status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (status === "unauthenticated") router.push("/login");
  }, [status, router]);

  if (status === "loading") {
    return (
      <div className="flex justify-center items-center min-h-screen bg-gray-50 text-gray-700 text-lg animate-pulse">
        Loading your dashboard...
      </div>
    );
  }

  if (!session) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen  text-gray-900 p-8 flex flex-col gap-10"
    >
      {/* ---------- HEADER ---------- */}
      <motion.div
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="flex flex-col md:flex-row justify-between items-center 
                   bg-linear-to-r from-teal-200 to-lime-200 
                   hover:bg-linear-to-l backdrop-blur-lg 
                   rounded-3xl p-6 shadow-lg border border-white/30"
      >
        <div className="flex items-center gap-5">
          <img
            src={session.user.image || "/default-avatar.png"}
            alt="Profile"
            className="w-24 h-24 rounded-full border-4 border-white shadow-md"
          />
          <div>
            <h2 className="text-2xl font-bold text-blue-900">
              {session.user.name}
            </h2>
            <p className="text-sm text-gray-800">{session.user.email}</p>
            <p className="mt-1 text-teal-900 font-medium">
              Full Stack Developer • Algorithm Enthusiast
            </p>
          </div>
        </div>

        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={() => signOut({ callbackUrl: "/" })}
          className="mt-6 md:mt-0 bg-red-600 hover:bg-red-700 text-white px-6 py-2 
                     rounded-lg flex items-center gap-2 shadow-md transition-all"
        >
          <LogOut size={18} /> Logout
        </motion.button>
      </motion.div>

      {/* ---------- STATS ---------- */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mx-5"
      >
        {[
          { title: "Simulations", value: "24", icon: <Activity /> },
          { title: "Success Rate", value: "83%", icon: <Star /> },
          { title: "Highest Score", value: "92", icon: <Code2 /> },
          { title: "Avg Efficiency", value: "O(n log n)", icon: <Settings /> },
        ].map((stat, i) => (
          <motion.div
            key={i}
            whileHover={{ scale: 1.05 }}
            className="p-6 rounded-2xl 
                       bg-gradient-to-r from-teal-200 to-lime-200 
                       hover:bg-gradient-to-l backdrop-blur-lg 
                       border border-white/30 shadow-md hover:shadow-xl transition-all"
          >
            <div className="flex justify-between items-center mb-3">
              <h3 className="text-lg font-semibold text-blue-900">
                {stat.title}
              </h3>
              <div className="text-teal-800">{stat.icon}</div>
            </div>
            <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
          </motion.div>
        ))}
      </motion.div>

      {/* ---------- ACHIEVEMENTS ---------- */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="bg-gradient-to-r from-teal-200 to-lime-200 hover:bg-gradient-to-l 
                   backdrop-blur-lg border border-white/30 p-6 rounded-3xl shadow-lg mx-15"
      >
        <h3 className="text-xl font-bold text-blue-900 mb-5 p-2">🏅 Achievements</h3>
        <div className="flex flex-wrap gap-4">
          {[
            { title: "Algorithm Ace", desc: "Solved 50+ challenges", icon: "⚡" },
            { title: "Bug Squasher", desc: "Debugged 100+ errors", icon: "🪲" },
            { title: "Code Marathoner", desc: "Coded 30 days straight", icon: "🔥" },
            { title: "Logic Guru", desc: "Ranked top 10 in logic tests", icon: "🧠" },
          ].map((badge, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.1 }}
              className="bg-white/80 p-4 rounded-xl shadow-md hover:shadow-xl 
                         transition-all cursor-pointer flex flex-col items-center w-40"
            >
              <div className="text-4xl mb-2">{badge.icon}</div>
              <h4 className="font-bold text-blue-900">{badge.title}</h4>
              <p className="text-xs text-gray-700 text-center">{badge.desc}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* ---------- CTA Section ---------- */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="bg-gradient-to-r from-teal-200 to-lime-200 hover:bg-gradient-to-l 
                   backdrop-blur-lg border border-white/30 rounded-3xl 
                   p-6 shadow-lg flex justify-between items-center"
      >
        <div>
          <h2 className="text-2xl font-bold text-blue-900">
            Ready for Your Next Challenge? 🚀
          </h2>
          <p className="text-gray-800">Keep your streak alive and aim higher!</p>
        </div>
        <button className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg shadow-lg transition-all">
          Start Now
        </button>
      </motion.div>
    </motion.div>
  );
}
