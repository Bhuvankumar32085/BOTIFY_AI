"use client";

import {
  motion,
  AnimatePresence,
  useMotionTemplate,
  useMotionValue,
} from "framer-motion";
import { useEffect, useState } from "react";
import Link from "next/link";
import axios from "axios";
import { useRouter } from "next/navigation";

interface Props {
  ownerId: string | undefined;
}

const DashboardClient = ({ ownerId }: Props) => {
  const [step, setStep] = useState(1);
  const [data, setData] = useState({
    bussnesssName: "",
    supportEmail: "",
    knowledge: "",
  });
  const router = useRouter();
  const [isDataInDB, setISDataInDB] = useState(false);

  const next = () => setStep((prev) => prev + 1);
  const back = () => setStep((prev) => prev - 1);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  function handleMouseMove({
    currentTarget,
    clientX,
    clientY,
  }: React.MouseEvent) {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  const slideVariants = {
    enter: { x: 50, opacity: 0, scale: 0.95, filter: "blur(10px)" },
    center: { x: 0, opacity: 1, scale: 1, filter: "blur(0px)" },
    exit: { x: -50, opacity: 0, scale: 0.95, filter: "blur(10px)" },
  };

  const handelSumbit = async () => {
    try {
      const res = await axios.post("/api/settings", { ownerId, ...data });
      if (res?.data?.success) {
        console.log(res?.data?.setting);
        router.push("/");
      }
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    const handelGetSettingData = async () => {
      try {
        const res = await axios.post("/api/settings/get", { ownerId });
        if (res?.data?.success) {
          console.log(res?.data?.setting);
          const { knowledge, supportEmail, bussnesssName } = res?.data?.setting;
          setData({ knowledge, supportEmail, bussnesssName });
          setISDataInDB(true);
        }
      } catch (error) {
        console.error(error);
        setISDataInDB(false);
      }
    };

    handelGetSettingData();
  }, [ownerId]);

  return (
    <main
      className="min-h-screen bg-black text-white flex items-center justify-center px-4 relative overflow-hidden selection:bg-blue-500/30"
      onMouseMove={handleMouseMove}
    >
      {/* --- MOVING GRID BACKGROUND --- */}
      <div className="absolute inset-0 z-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-size-[4rem_4rem] mask-[radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />

      {/* --- AMBIENT GLOW BLOBS --- */}
      <motion.div
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 8, repeat: Infinity }}
        className="absolute top-0 left-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-[128px] pointer-events-none"
      />
      <motion.div
        animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 10, repeat: Infinity, delay: 2 }}
        className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-[128px] pointer-events-none"
      />

      {/* --- BACK BUTTON --- */}
      <Link href="/" className="absolute top-6 left-6 z-50 group">
        <motion.div
          whileHover={{ x: -5 }}
          className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all backdrop-blur-md"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="text-gray-400 group-hover:text-white transition-colors"
          >
            <path d="M19 12H5M12 19l-7-7 7-7" />
          </svg>
          <span className="text-sm font-medium text-gray-400 group-hover:text-white transition-colors">
            Back Home
          </span>
        </motion.div>
      </Link>

      {isDataInDB && (
        <div className="absolute top-6 right-6 z-50 group ">
          <motion.button
            whileHover={{ x: -5 }}
            onClick={() => router.push("/embed")}
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-green-400 hover:bg-white/10 hover:border-blue-400 transition-all backdrop-blur-md"
          >
            Embed ChatBot
          </motion.button>
        </div>
      )}

      {/* --- MAIN GLASS CARD --- */}
      <div className="relative max-w-2xl w-full z-10 group">
        {/* Spotlight Border */}
        <motion.div
          className="pointer-events-none absolute -inset-px rounded-3xl opacity-0 transition duration-300 group-hover:opacity-100"
          style={{
            background: useMotionTemplate`
              radial-gradient(
                650px circle at ${mouseX}px ${mouseY}px,
                rgba(59, 130, 246, 0.15),
                transparent 80%
              )
            `,
          }}
        />

        <div className="relative bg-gray-950/80 backdrop-blur-2xl border border-white/10 rounded-3xl p-8 md:p-12 shadow-2xl overflow-hidden">
          {/* Progress Indicator */}
          <div className="mb-10">
            <div className="flex justify-between items-end mb-3">
              <span className="text-xs font-bold text-blue-400 uppercase tracking-widest">
                Setup Wizard
              </span>
              <span className="text-xs font-medium text-gray-500">
                Step {step} / 3
              </span>
            </div>
            <div className="h-2 w-full bg-gray-800/50 rounded-full overflow-hidden backdrop-blur-sm">
              <motion.div
                className="h-full bg-linear-to-r from-blue-600 via-blue-400 to-purple-500 relative"
                initial={{ width: 0 }}
                animate={{ width: `${(step / 3) * 100}%` }}
                transition={{ type: "spring", stiffness: 50, damping: 15 }}
              >
                {/* Glow effect on the bar */}
                <div className="absolute right-0 top-0 bottom-0 w-20 bg-linear-to-l from-white/50 to-transparent opacity-50" />
                <div className="absolute inset-0 bg-blue-500/20 blur-[6px]" />
              </motion.div>
            </div>
          </div>

          <div className="min-h-80 relative">
            <AnimatePresence mode="wait" initial={false}>
              {/* --- STEP 1: BUSINESS NAME --- */}
              {step === 1 && (
                <motion.div
                  key="step1"
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.4, ease: "easeOut" }}
                  className="flex flex-col h-full justify-center"
                >
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="w-12 h-12 bg-blue-500/10 rounded-xl flex items-center justify-center mb-6 border border-blue-500/20 text-blue-400"
                  >
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path d="M3 21l18 0" />
                      <path d="M5 21l0 -14l8 -4l8 4l0 14" />
                      <path d="M10 9l4 0" />
                      <path d="M9 21l0 -4l6 0l0 4" />
                    </svg>
                  </motion.div>

                  <h2 className="text-3xl md:text-5xl font-bold mb-4 bg-clip-text text-transparent bg-linear-to-r from-white via-white to-gray-500">
                    Let&#39;s name your AI.
                  </h2>
                  <p className="text-gray-400 mb-8 text-lg font-light">
                    What is the name of your business or website?
                  </p>

                  <div className="relative group/input">
                    <input
                      type="text"
                      value={data.bussnesssName}
                      onChange={(e) =>
                        setData({ ...data, bussnesssName: e.target.value })
                      }
                      placeholder="e.g. Acme Corp"
                      className="w-full bg-gray-900/50 border border-gray-700/50 rounded-2xl px-6 py-5 text-xl text-white placeholder:text-gray-600 focus:border-blue-500/50 focus:ring-4 focus:ring-blue-500/10 focus:bg-gray-900 transition-all outline-none"
                      autoFocus
                    />
                    <div className="absolute inset-0 rounded-2xl pointer-events-none border border-blue-500/0 group-focus-within/input:border-blue-500/50 transition-all duration-500" />
                  </div>

                  <div className="mt-auto pt-8 flex justify-end">
                    <motion.button
                      whileHover={{
                        scale: 1.02,
                        boxShadow: "0 0 20px rgba(37, 99, 235, 0.3)",
                      }}
                      whileTap={{ scale: 0.98 }}
                      onClick={next}
                      disabled={!data.bussnesssName}
                      className="group relative px-8 py-4 bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed rounded-xl font-semibold text-white overflow-hidden"
                    >
                      <div className="absolute inset-0 w-full h-full bg-linear-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-in-out" />
                      <span className="relative flex items-center gap-2">
                        Continue{" "}
                        <span className="group-hover:translate-x-1 transition-transform">
                          →
                        </span>
                      </span>
                    </motion.button>
                  </div>
                </motion.div>
              )}

              {/* --- STEP 2: EMAIL --- */}
              {step === 2 && (
                <motion.div
                  key="step2"
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.4, ease: "easeOut" }}
                  className="flex flex-col h-full justify-center"
                >
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="w-12 h-12 bg-purple-500/10 rounded-xl flex items-center justify-center mb-6 border border-purple-500/20 text-purple-400"
                  >
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <rect width="20" height="16" x="2" y="4" rx="2" />
                      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                    </svg>
                  </motion.div>

                  <h2 className="text-3xl md:text-5xl font-bold mb-4 bg-clip-text text-transparent bg-linear-to-r from-white via-white to-gray-500">
                    Contact details.
                  </h2>
                  <p className="text-gray-400 mb-8 text-lg font-light">
                    Where should we forward complex queries?
                  </p>

                  <div className="relative group/input">
                    <input
                      type="email"
                      value={data.supportEmail}
                      onChange={(e) =>
                        setData({ ...data, supportEmail: e.target.value })
                      }
                      placeholder="support@company.com"
                      className="w-full bg-gray-900/50 border border-gray-700/50 rounded-2xl px-6 py-5 text-xl text-white placeholder:text-gray-600 focus:border-purple-500/50 focus:ring-4 focus:ring-purple-500/10 focus:bg-gray-900 transition-all outline-none"
                      autoFocus
                    />
                  </div>

                  <div className="mt-auto pt-8 flex justify-between items-center">
                    <button
                      onClick={back}
                      className="text-gray-500 hover:text-white transition-colors px-4 py-2 font-medium"
                    >
                      Back
                    </button>
                    <motion.button
                      whileHover={{
                        scale: 1.02,
                        boxShadow: "0 0 20px rgba(37, 99, 235, 0.3)",
                      }}
                      whileTap={{ scale: 0.98 }}
                      onClick={next}
                      disabled={!data.supportEmail}
                      className="group relative px-8 py-4 bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed rounded-xl font-semibold text-white overflow-hidden"
                    >
                      <div className="absolute inset-0 w-full h-full bg-linear-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-in-out" />
                      <span className="relative flex items-center gap-2">
                        Continue{" "}
                        <span className="group-hover:translate-x-1 transition-transform">
                          →
                        </span>
                      </span>
                    </motion.button>
                  </div>
                </motion.div>
              )}

              {/* --- STEP 3: KNOWLEDGE BASE --- */}
              {step === 3 && (
                <motion.div
                  key="step3"
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.4, ease: "easeOut" }}
                  className="flex flex-col h-full justify-center"
                >
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="w-12 h-12 bg-emerald-500/10 rounded-xl flex items-center justify-center mb-6 border border-emerald-500/20 text-emerald-400"
                  >
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path d="M12 2a5 5 0 0 0-5 5v2a5 5 0 0 0 10 0V7a5 5 0 0 0-5-5Z" />
                      <path d="M19 11v2a7 7 0 0 1-14 0v-2" />
                      <path d="M12 22v-2" />
                    </svg>
                  </motion.div>

                  <h2 className="text-3xl md:text-5xl font-bold mb-4 bg-clip-text text-transparent bg-linear-to-r from-white via-white to-gray-500">
                    Train the brain.
                  </h2>
                  <p className="text-gray-400 mb-8 text-lg font-light">
                    Paste your FAQ or business info here.
                  </p>

                  <div className="relative group/input grow">
                    <textarea
                      rows={5}
                      value={data.knowledge}
                      onChange={(e) =>
                        setData({ ...data, knowledge: e.target.value })
                      }
                      placeholder="Example: We offer a 30-day return policy. Our support hours are 9 AM - 5 PM EST..."
                      className="w-full bg-gray-900/50 border border-gray-700/50 rounded-2xl px-6 py-5 text-lg text-white placeholder:text-gray-600 focus:border-emerald-500/50 focus:ring-4 focus:ring-emerald-500/10 focus:bg-gray-900 transition-all outline-none resize-none"
                      autoFocus
                    />
                  </div>

                  <div className="mt-8 flex justify-between items-center">
                    <button
                      onClick={back}
                      className="text-gray-500 hover:text-white transition-colors px-4 py-2 font-medium"
                    >
                      Back
                    </button>
                    <motion.button
                      whileHover={{
                        scale: 1.05,
                        boxShadow: "0 0 30px rgba(16, 185, 129, 0.4)",
                      }}
                      whileTap={{ scale: 0.95 }}
                      onClick={handelSumbit}
                      disabled={!data.knowledge}
                      className="group relative px-8 py-4 bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 disabled:cursor-not-allowed rounded-xl font-bold text-white overflow-hidden transition-colors"
                    >
                      <div className="absolute inset-0 w-full h-full bg-linear-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-in-out" />
                      <span className="relative flex items-center gap-2">
                        Launch Dashboard 🚀
                      </span>
                    </motion.button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </main>
  );
};

export default DashboardClient;
