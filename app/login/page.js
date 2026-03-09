"use client";
import { signIn } from "next-auth/react";
import { motion } from "framer-motion";
import { Github, Mail, UserCircle2, Chrome } from "lucide-react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { useEffect } from "react";
export default function LoginPage() {
  const { data: session, status } = useSession();
  const router = useRouter();

  // Redirect if already logged in
  useEffect(() => {
    if (status === "authenticated") {
      router.push("/dashboard"); // or wherever your main page is
    }
  }, [status, router]);
  
  const providers = [
    {
      name: "GitHub",
      icon: <Github size={22} />,
      color: "from-gray-800 to-gray-900",
      hover: "hover:from-gray-700 hover:to-black",
      handler: () => signIn("github"),
    },
    {
      name: "Google",
      icon: <Chrome size={22} />,
      color: "from-red-500 to-orange-500",
      hover: "hover:from-red-600 hover:to-orange-600",
      handler: () => signIn("google"),
    },
    {
      name: "Email",
      icon: <Mail size={22} />,
      color: "from-blue-600 to-indigo-600",
      hover: "hover:from-blue-700 hover:to-indigo-700",
      handler: () => signIn("email"),
    },
    {
      name: "Guest Login",
      icon: <UserCircle2 size={22} />,
      color: "from-teal-500 to-lime-500",
      hover: "hover:from-teal-600 hover:to-lime-600",
      handler: () => alert("Guest mode coming soon 👀"),
    },
  ];

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated Background Gradient */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(125%_125%_at_50%_10%,#000_40%,#63e_100%)]"></div>

      {/*  Floating Gradient Orbs */}
      <motion.div
        className="absolute w-72 h-72 bg-lime-500/20 blur-3xl rounded-full"
        animate={{
          x: [0, 100, -100, 0],
          y: [0, -50, 50, 0],
          scale: [1, 1.2, 1, 1.1],
        }}
        transition={{ duration: 10, repeat: Infinity }}
      />
      <motion.div
        className="absolute w-72 h-72 bg-teal-400/20 blur-3xl rounded-full"
        animate={{
          x: [50, -50, 100, 0],
          y: [-30, 30, -50, 0],
          scale: [1.1, 1, 1.2, 1],
        }}
        transition={{ duration: 12, repeat: Infinity }}
      />

      {/*  Login Card */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 bg-linear-to-r from-teal-200/90 to-lime-200/90 backdrop-blur-md rounded-3xl p-10 shadow-2xl w-[90%] max-w-md text-center border border-white/20"
      >
        <motion.h1
          className="text-4xl font-extrabold text-blue-900 mb-4"
          initial={{ scale: 0.9 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          Welcome to <span className="text-blue-800">CodeEZ</span>
        </motion.h1>

        <p className="text-gray-800 mb-8 text-sm">
          Visualize, simulate & understand algorithms like never before 🚀
        </p>

        {/* 🔹 Provider Buttons */}
        <div className="space-y-4">
          {providers.map((p, index) => (
            <motion.button
              key={index}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={p.handler}
              className={`flex items-center justify-center gap-3 w-full py-3 text-white font-semibold rounded-xl bg-gradient-to-r ${p.color} ${p.hover} shadow-md transition-all duration-300`}
            >
              {p.icon} Continue with {p.name}
            </motion.button>
          ))}
        </div>

        <div className="my-6">
          <hr className="border-gray-300" />
        </div>

        <p className="mt-6 text-xs text-gray-700">
          By continuing, you agree to our{" "}
          <a href="#" className="text-blue-700 hover:underline">
            Terms of Service
          </a>{" "}
          and{" "}
          <a href="#" className="text-blue-700 hover:underline">
            Privacy Policy
          </a>.
        </p>
      </motion.div>
    </div>
  );
}
