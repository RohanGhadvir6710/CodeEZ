"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Github, Linkedin, Mail, Twitter } from "lucide-react";
import { useSession } from "next-auth/react";
import { toast } from "react-toastify";

const Footer = () => {
  const { data: session } = useSession();

  // 🌟 Quotes Array
  const quotes = [
    {
      text: "Programs must be written for people to read, and only incidentally for machines to execute.",
      author: "Harold Abelson",
    },
    {
      text: "Talk is cheap. Show me the code.",
      author: "Linus Torvalds",
    },
    {
      text: "First, solve the problem. Then, write the code.",
      author: "John Johnson",
    },
    {
      text: "Experience is the name everyone gives to their mistakes.",
      author: "Oscar Wilde",
    },
    {
      text: "Any fool can write code that a computer can understand. Good programmers write code that humans can understand.",
      author: "Martin Fowler",
    },
    {
      text: "The best error message is the one that never shows up.",
      author: "Thomas Fuchs",
    },
    {
      text: "Code is like humor. When you have to explain it, it’s bad.",
      author: "Cory House",
    },
  ];

  const [quote, setQuote] = useState(quotes[0]);

  // 🔁 Randomly change quote every 10 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      const random = quotes[Math.floor(Math.random() * quotes.length)];
      setQuote(random);
    }, 10000);
    return () => clearInterval(interval);
  }, []);

  const handleProtectedClick = (e, href) => {
    if (!session) {
      e.preventDefault();
      toast.warn("Please login or register to access this section.", {
        position: "bottom-center",
        autoClose: 2000,
        theme: "dark",
      });
    }
  };

  return (
    <footer className="relative bg-linear-to-b from-black via-neutral-950 to-black text-gray-300 border-t border-lime-400/30 mt-20">
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-12">
        {/* 🌐 Brand Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <h2 className="text-4xl font-extrabold text-lime-400 mb-4">
            CodeEZ
          </h2>
          <p className="text-gray-400 leading-relaxed text-sm">
            Empowering learners to understand algorithms and data structures
            through interactive visualizations and real coding experience.
          </p>
          <div className="mt-4 flex gap-4">
            <Link href="https://github.com" target="_blank">
              <Github className="w-6 h-6 text-gray-400 hover:text-lime-400 transition-transform hover:scale-110" />
            </Link>
            <Link href="https://linkedin.com" target="_blank">
              <Linkedin className="w-6 h-6 text-gray-400 hover:text-lime-400 transition-transform hover:scale-110" />
            </Link>
            <Link href="mailto:contact@codeez.com">
              <Mail className="w-6 h-6 text-gray-400 hover:text-lime-400 transition-transform hover:scale-110" />
            </Link>
            <Link href="https://twitter.com" target="_blank">
              <Twitter className="w-6 h-6 text-gray-400 hover:text-lime-400 transition-transform hover:scale-110" />
            </Link>
          </div>
        </motion.div>

        {/* ⚙️ Navigation */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.7 }}
        >
          <h3 className="text-lg font-semibold text-lime-400 mb-3">Explore</h3>
          <ul className="space-y-3 text-sm text-gray-400">
            <li>
              <Link href="/" className="hover:text-lime-400 transition">
                Home
              </Link>
            </li>
            <li>
              <Link
                href={session ? "/algorithm" : "#"}
                onClick={(e) => handleProtectedClick(e, "/algorithms")}
                className="hover:text-lime-400 transition"
              >
                Algorithms
              </Link>
            </li>
            <li>
              <Link
                href={session ? "/editor" : "#"}
                onClick={(e) => handleProtectedClick(e, "/editor")}
                className="hover:text-lime-400 transition"
              >
                Code Editor
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-lime-400 transition">
                About Us
              </Link>
            </li>
          </ul>
        </motion.div>

        {/* 💡 Dynamic Quote Section */}
        <motion.div
          key={quote.text}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7 }}
          className="text-gray-400 text-sm leading-relaxed"
        >
          <h3 className="text-lg font-semibold text-lime-400 mb-3">
            Inspiration
          </h3>
          <p className="italic">“{quote.text}”</p>
          <p className="text-xs mt-2 text-gray-500">– {quote.author}</p>
        </motion.div>
      </div>

      {/* 🔻 Floating Glow */}
      <motion.div
        className="absolute inset-x-0 bottom-0 h-16 bg-linear-to-t from-lime-400/10 to-transparent blur-3xl"
        animate={{ opacity: [0.3, 0.6, 0.3] }}
        transition={{ repeat: Infinity, duration: 6 }}
      />

      {/* ⚡ Bottom Line */}
      <div className="border-t border-lime-400/20 py-4 text-center text-xs text-gray-500">
        <p>
          © {new Date().getFullYear()}{" "}
          <span className="text-lime-400 font-semibold">CodeEZ</span>. All rights
          reserved.
        </p>
        <p className="mt-1 text-gray-600">
          Built with ❤️ using Next.js, Tailwind, and Framer Motion.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
