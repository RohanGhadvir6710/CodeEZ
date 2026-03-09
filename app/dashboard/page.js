"use client";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { motion } from "framer-motion";

export default function Dashboard() {
  const { data: session } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (!session) router.push("/login");
  }, [session, router]);

  if (!session) return null;

  return (
    <div className="min-h-screen w-full flex flex-col md:flex-row p-6 md:p-10 text-gray-800 transition-all duration-500">
      {/* ---------- SIDEBAR ---------- */}
      <aside className="md:w-[25%] bg-linear-to-r from-teal-200 to-lime-200 hover:bg-linear-to-l backdrop-blur-lg rounded-2xl p-6 flex flex-col items-center shadow-lg mb-6 md:mb-0 mr-10">
        <img
          src={session.user.image}
          alt="Profile"
          className="w-24 h-24 rounded-full border-4 border-white shadow-md mb-3"
        />
        <h2 className="text-xl font-semibold text-blue-900">{session.user.name}</h2>
        <p className="text-sm text-gray-700">{session.user.email}</p>

        <nav className="mt-8 flex flex-col gap-3 w-full">
          {["Stats", "Progress", "Settings"].map((tab, i) => (
            <button
              key={i}
              className="py-2 rounded-lg font-medium bg-white/60 hover:bg-white/80 text-blue-900 transition-all duration-300"
            >
              {tab}
            </button>
          ))}
        </nav>
      </aside>

      {/* ---------- MAIN DASHBOARD ---------- */}
      <main className="flex-1 flex flex-col gap-8 ">
        {/* Top Welcome Section */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="w-full p-6 bg-linear-to-r from-teal-200 to-lime-200 hover:bg-linear-to-l backdrop-blur-lg rounded-2xl shadow-md"
        >
          <h1 className="text-3xl font-bold text-blue-900">
            Welcome Back, {session.user.name.split(" ")[0]} 👋
          </h1>
          <p className="text-gray-700 mt-2">
            Here’s your coding simulation overview and progress summary.
          </p>
        </motion.div>

        {/* Stats Section */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 ">
          {[
            { title: "Problems Solved", value: "42", icon: "💡" },
            { title: "Accuracy", value: "87%", icon: "🎯" },
            { title: "Simulations", value: "12", icon: "🧩" },
          ].map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              whileHover={{ scale: 1.05 }}
              className="p-6 rounded-2xl bg-linear-to-r from-teal-200 to-lime-200 shadow-md cursor-pointer"
            >
              <p className="text-5xl">{stat.icon}</p>
              <h3 className="text-lg font-semibold text-blue-900 mt-3">
                {stat.title}
              </h3>
              <p className="text-3xl font-bold text-gray-800 mt-1">
                {stat.value}
              </p>
            </motion.div>
          ))}
        </section>

        {/* Progress Graph or Details */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="p-6 bg-linear-to-r from-teal-200 to-lime-200 hover:bg-linear-to-l backdrop-blur-lg rounded-2xl shadow-md"
        >
          <h2 className="text-2xl font-bold text-blue-900 mb-3">
            Weekly Progress 📈
          </h2>
          <div className="flex flex-wrap gap-4">
            {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map(
              (day, index) => (
                <div
                  key={day}
                  className="flex flex-col items-center w-14"
                >
                  <div
                    className="w-10 bg-linear-to-r from-teal-300 to-lime-200 rounded-full"
                    style={{ height: `${(index + 2) * 10}px` }}
                  ></div>
                  <p className="text-sm mt-1">{day}</p>
                </div>
              )
            )}
          </div>
        </motion.div>

        {/* Settings or Actions */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="p-6 bg-linear-to-r from-teal-200 to-lime-200 rounded-2xl shadow-md flex justify-between items-center"
        >
          <div>
            <h2 className="text-2xl font-bold text-blue-900">
              Ready for Next Simulation? 
            </h2>
            <p className="text-gray-700">Continue your learning journey!</p>
          </div>
          <button onClick={()=>router.push("/algorithm")} className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg shadow-lg transition-all">
            Start Now
          </button>
        </motion.div>
      </main>
    </div>
  );
}
