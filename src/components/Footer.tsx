"use client";

import { motion } from "framer-motion";

const Footer = () => {
  return (
    <footer className="relative border-t border-gray-800 bg-[#0A0A0A] text-gray-400">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="mx-auto max-w-7xl px-6 py-14"
      >
        {/* Brand & Description */}
        <div className="text-center md:text-left">
          <h2 className="text-2xl font-extrabold text-white">
            Botify<span className="text-blue-500">AI</span>
          </h2>

          <p className="mt-4 max-w-2xl text-sm leading-relaxed mx-auto md:mx-0">
            BotifyAI helps businesses add intelligent AI customer support to
            their websites. Build, train, and deploy your own AI chatbot using
            your business knowledge — no complex setup required.
          </p>
        </div>

        {/* Divider */}
        <div className="my-10 border-t border-gray-800" />

        {/* Bottom */}
        <div className="flex flex-col gap-3 text-center text-xs md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} BotifyAI. All rights reserved.</p>

          <p className="text-gray-500">
            Secure • Fast • Built for modern websites
          </p>
        </div>
      </motion.div>
    </footer>
  );
};

export default Footer;
