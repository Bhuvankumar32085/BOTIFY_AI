"use client";

import { motion, AnimatePresence } from "framer-motion";
import { LayoutDashboard, LogOut } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { Zap } from "lucide-react";
import axios from "axios";
import { useRouter } from "next/navigation";

const Navbar = ({ email }: { email: string | undefined }) => {
  const [open, setOpen] = useState(false);
  const profileRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const firstLetter = email?.charAt(0).toUpperCase();

  // close popup on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (
        profileRef.current &&
        !profileRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const handelLogin = () => {
    window.location.href = "/api/auth/login";
  };

  const handleLogout = async () => {
    try {
      const res = await axios.post("/api/auth/logout");
      if (res?.data?.success) {
        router.push("/");
      }
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 100, damping: 20, delay: 0.1 }}
      className="fixed top-0 left-0 right-0 z-50 flex justify-center px-4 pt-6"
    >
      <div className="relative w-full max-w-5xl rounded-2xl border border-white/10 bg-gray-900/70 shadow-2xl shadow-black/50 backdrop-blur-xl">
        <div className="absolute inset-0 -z-10 rounded-2xl bg-linear-to-r from-blue-600/10 via-purple-600/10 to-blue-600/10 blur-xl" />

        <div className="flex h-16 items-center justify-between px-4 md:px-6">
          <div className="flex items-center gap-2 cursor-pointer group">
            <div className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-linear-to-tr from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-500/30 transition-transform group-hover:scale-105 group-hover:shadow-blue-500/50">
              <Zap size={20} fill="currentColor" />
              <div className="absolute inset-0 rounded-xl bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
            <div className="text-xl font-bold tracking-tight text-white">
              Botify<span className="text-blue-500">AI</span>
            </div>
          </div>

          {email ? (
            <div ref={profileRef} className="relative">
              {/* PROFILE AVATAR */}
              <motion.div
                whileTap={{ scale: 0.95 }}
                onClick={() => setOpen(!open)}
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-linear-to-r from-blue-600 to-indigo-600 font-bold text-white shadow-lg"
              >
                {firstLetter}
              </motion.div>

              {/* DROPDOWN */}
              <AnimatePresence>
                {open && (
                  <motion.div
                    initial={{ opacity: 0, y: -10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -10, scale: 0.95 }}
                    transition={{ duration: 0.15 }}
                    className="absolute right-0 mt-4 w-52 rounded-xl border border-gray-800 bg-gray-900/95 backdrop-blur-xl shadow-xl"
                  >
                    <button
                      onClick={() => {
                        return email
                          ? router.push("/dashboard")
                          : alert("please Login");
                      }}
                      className="flex w-full items-center gap-2 px-4 py-3 text-sm text-blue-400 hover:bg-red-500/10 transition"
                    >
                      <LayoutDashboard size={16} />
                      Dashboard
                    </button>
                    <button
                      onClick={handleLogout}
                      className="flex w-full items-center gap-2 px-4 py-3 text-sm text-red-400 hover:bg-red-500/10 transition"
                    >
                      <LogOut size={16} />
                      Logout
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ) : (
            <motion.button
              whileHover={{
                scale: 1.05,
                boxShadow: "0 0 20px rgba(37, 99, 235, 0.6)",
              }}
              onClick={handelLogin}
              whileTap={{ scale: 0.95 }}
              className="group relative flex items-center gap-2 overflow-hidden rounded-xl bg-linear-to-r from-blue-600 to-indigo-600 px-6 py-2.5 font-bold text-white shadow-lg shadow-blue-900/30"
            >
              <div className="absolute inset-0 -translate-x-full group-hover:animate-[shimmer_1.5s_infinite] bg-linear-to-r from-transparent via-white/20 to-transparent" />
              <span className="relative z-10">Login</span>
            </motion.button>
          )}
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;
