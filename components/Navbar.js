"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useSession } from "next-auth/react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const { data: session } = useSession();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // 🌀 Add glow on scroll
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        scrolled
          ? "bg-black/80 backdrop-blur-lg border-b border-lime-400/30 shadow-lg shadow-lime-500/10"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
        {/*  Brand */}
        <Link
          href="/"
          className="font-extrabold text-3xl text-white tracking-tight hover:text-lime-400 transition"
        >
          <span className="text-lime-400">&lt;Code</span>EZ /&gt;
        </Link>

        {/*  Mobile Toggle */}
        <button
          className="md:hidden text-white focus:outline-none"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>

        {/*  Navigation Links */}
        <div
          className={`${
            isOpen
              ? "flex flex-col absolute top-16 left-0 w-full bg-black/90 p-6 space-y-4 border-t border-lime-400/20"
              : "hidden"
          } md:flex md:flex-row md:static md:space-x-6 md:space-y-0`}
        >
          {session ? (
            <>
              
              {[
                { name: "Dashboard", path: "/dashboard" },
                { name: "Practice", path: "/pratice" },
                { name: "Algorithms", path: "/algorithm" },
                { name: "Editor", path: "/editor" },
                { name: "Our Team", path: "/team" },
                { name: "Profile", path: "/profile" },
              ].map((link, i) => (
                <Link key={i} href={link.path}>
                  <button className="text-gray-900 bg-linear-to-r from-lime-300 to-teal-300 hover:from-lime-400 hover:to-teal-400 font-semibold rounded-full text-sm px-5 py-2.5 shadow-md hover:shadow-lime-400/40 transition-all duration-300">
                    {link.name}
                  </button>
                </Link>
              ))}
            </>
          ) : (
            <Link href="/login">
              <button className="text-white bg-linear-to-r from-lime-500 to-teal-400 hover:from-lime-400 hover:to-teal-300 font-semibold rounded-full text-sm px-6 py-2.5 shadow-lg hover:shadow-lime-400/40 transition-all duration-300">
                Login
              </button>
            </Link>
          )}
        </div>
      </div>

      {/*  Neon Underline */}
      <div className="h-px bg-linear-to-r from-transparent via-lime-400 to-transparent opacity-60"></div>
    </nav>
  );
}
