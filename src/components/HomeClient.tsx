"use client";

import React, { useRef, useState, useEffect } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  Variants,
} from "framer-motion";
import Lenis from "lenis";
import { useRouter } from "next/navigation";

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 30, scale: 0.95 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: "spring", stiffness: 100, damping: 20 },
  },
};

const MessageIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="28"
    height="28"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
  </svg>
);

interface TiltCardProps {
  children: React.ReactNode;
}

const TiltCard = ({ children }: TiltCardProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 150, damping: 20 });
  const mouseYSpring = useSpring(y, { stiffness: 150, damping: 20 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["7deg", "-7deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-7deg", "7deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isMobile || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const xPct = (e.clientX - rect.left) / rect.width - 0.5;
    const yPct = (e.clientY - rect.top) / rect.height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateY: isMobile ? 0 : rotateY,
        rotateX: isMobile ? 0 : rotateX,
        transformStyle: "preserve-3d",
        willChange: "transform",
      }}
      variants={itemVariants}
      className="relative group rounded-2xl bg-gray-900/50 border border-gray-800/80 backdrop-blur-sm p-6 md:p-8 h-full"
    >
      {!isMobile && (
        <div className="absolute inset-0 rounded-2xl bg-linear-to-r from-blue-600/20 to-purple-600/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
      )}

      <div
        style={{ transform: isMobile ? "none" : "translateZ(20px)" }}
        className="relative z-10"
      >
        {children}
      </div>
    </motion.div>
  );
};

const FloatingChatButton = () => {
  return (
    <motion.div
      className="fixed bottom-6 right-6 z-50 md:bottom-10 md:right-10"
      initial={{ opacity: 0, scale: 0 }}
      animate={{
        opacity: 1,
        scale: 1,
        y: [0, -15, 0], // Floating animation logic (Up/Down)
      }}
      transition={{
        opacity: { duration: 0.5 },
        scale: { duration: 0.5 },
        y: {
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut", // Smooth floating
        },
      }}
    >
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="w-16 h-16 bg-blue-600 hover:bg-blue-500 rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(37,99,235,0.5)] border border-blue-400/30 text-white cursor-pointer"
      >
        <MessageIcon />
      </motion.button>
    </motion.div>
  );
};

const HomeClient = ({ email }: { email: string | undefined }) => {
  const router = useRouter();
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <main className="min-h-screen bg-[#0A0A0A] text-white overflow-x-hidden hide-scrollbar relative selection:bg-blue-500/30">
      {/* Animated Background Blobs */}
      <motion.div
        animate={{
          scale: [1, 1.1, 1],
          opacity: [0.3, 0.5, 0.3],
          x: [0, 20, 0],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[-10%] left-[-10%] w-72 h-72 md:w-125 md:h-125 bg-blue-800/30 rounded-full blur-[80px] mix-blend-screen pointer-events-none"
      />

      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.2, 0.4, 0.2],
          x: [0, -30, 0],
        }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-[-10%] right-[-10%] w-64 h-64 md:w-100 md:h-100 bg-purple-800/25 rounded-full blur-[80px] mix-blend-screen pointer-events-none"
      />

      <section className="max-w-7xl mx-auto px-5 pt-20 pb-16 md:pt-32 md:pb-24 relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="text-center max-w-4xl mx-auto"
        >
          <motion.h1
            variants={itemVariants}
            className="text-4xl mt-10 sm:text-5xl md:text-7xl font-extrabold leading-[1.1] tracking-tight"
          >
            AI Customer Support <br className="hidden sm:block" />
            <span className="text-transparent bg-clip-text bg-linear-to-r from-blue-400 via-blue-500 to-purple-500">
              Built for Modern Websites
            </span>
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="mt-6 md:mt-8 text-gray-400 mx-auto text-lg md:text-xl leading-relaxed max-w-2xl"
          >
            Add a powerful AI chatbot to your website in minutes. Let your
            customers get instant answers using your own knowledge base.
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="mt-10 flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              onClick={() => {
                return email
                  ? router.push("/dashboard")
                  : alert("please Login");
              }}
              whileTap={{ scale: 0.98 }}
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-blue-600 hover:bg-blue-500 transition-colors font-bold text-lg shadow-lg shadow-blue-900/20"
            >
              Go To Dashboard
            </motion.button>
          </motion.div>
        </motion.div>
      </section>

      {/* --- WHY CHOOSE SECTION --- */}
      <section className="max-w-7xl mx-auto px-5 py-16 md:py-24 relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >
          <motion.h2
            variants={itemVariants}
            className="text-3xl md:text-5xl font-bold text-center mb-12 md:mb-16"
          >
            Why Choose <span className="text-blue-500">Support AI</span>
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            <TiltCard>
              <h3 className="text-xl md:text-2xl font-bold mb-3">
                Train with Data
              </h3>
              <p className="text-gray-400 leading-relaxed">
                Use your documents and FAQs to train your AI chatbot in seconds.
              </p>
            </TiltCard>

            <TiltCard>
              <h3 className="text-xl md:text-2xl font-bold mb-3">
                Easy Integration
              </h3>
              <p className="text-gray-400 leading-relaxed">
                Just copy-paste a small script and go live instantly.
              </p>
            </TiltCard>

            <TiltCard>
              <h3 className="text-xl md:text-2xl font-bold mb-3">
                24/7 Support
              </h3>
              <p className="text-gray-400 leading-relaxed">
                Answer customer questions anytime without extra human cost.
              </p>
            </TiltCard>
          </div>
        </motion.div>
      </section>

      <FloatingChatButton />
    </main>
  );
};

export default HomeClient;
