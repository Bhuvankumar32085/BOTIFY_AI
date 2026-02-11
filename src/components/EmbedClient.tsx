"use client";

import { motion, Variants } from "framer-motion"; // 1. Import Variants
import { useState } from "react";
import Link from "next/link";

// --- TYPE DEFINITION ---
interface Props {
  dataOwnerId: string | undefined;
}

const EmbedClient = ({ dataOwnerId }: Props) => {
  const [copied, setCopied] = useState(false);

  const scriptCode = `<script 
  data-owner-id="${dataOwnerId}"
  src="${process.env.NEXT_PUBLIC_APP_URL}/chatBot.js"
></script>`;

  const copyToClipboard = () => {
    navigator.clipboard.writeText(scriptCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // --- ANIMATION VARIANTS (Fixed Types) ---

  // 2. Add ': Variants' annotation here
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.2 },
    },
  };

  // 3. Add ': Variants' annotation here
  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20, filter: "blur(5px)" },
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  return (
    <main className="min-h-screen bg-[#050505] text-white px-4 py-20 md:px-6 relative overflow-hidden selection:bg-indigo-500/30">
      {/* --- BACKGROUND ANIMATION --- */}
      <div className="absolute inset-0 w-full h-full bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-size-[24px_24px] pointer-events-none" />
      <motion.div
        animate={{ scale: [1, 1.2, 1], opacity: [0.15, 0.3, 0.15] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-0 right-0 w-150 h-150 bg-indigo-600/10 rounded-full blur-[120px] pointer-events-none"
      />
      <motion.div
        animate={{ scale: [1, 1.1, 1], opacity: [0.1, 0.2, 0.1] }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2,
        }}
        className="absolute bottom-0 left-0 w-125 h-125 bg-purple-600/10 rounded-full blur-[120px] pointer-events-none"
      />

      {/* --- BACK BUTTON --- */}
      <Link
        href="/dashboard"
        className="absolute top-6 left-6 md:top-10 md:left-10 z-50 group"
      >
        <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 hover:bg-white/10 border border-white/5 hover:border-white/20 backdrop-blur-md transition-all duration-300">
          <svg
            width="16"
            height="16"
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
            Back
          </span>
        </div>
      </Link>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-4xl mx-auto relative z-10"
      >
        {/* --- HEADER --- */}
        <div className="text-center mb-16">
          <motion.div
            variants={itemVariants}
            className="inline-block mb-4 p-3 rounded-2xl bg-indigo-500/10 border border-indigo-500/20"
          >
            <svg
              className="w-8 h-8 text-indigo-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
              />
            </svg>
          </motion.div>
          <motion.h1
            variants={itemVariants}
            className="text-4xl md:text-6xl font-bold mb-6 tracking-tight"
          >
            Integration{" "}
            <span className="text-transparent bg-clip-text bg-linear-to-r from-indigo-400 to-purple-400">
              Guide
            </span>
          </motion.h1>
          <motion.p
            variants={itemVariants}
            className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed"
          >
            Install your AI chatbot in less than 2 minutes. Just copy, paste,
            and you are ready to go.
          </motion.p>
        </div>

        {/* --- STEP 1: THE SCRIPT (HERO CARD) --- */}
        <motion.div variants={itemVariants} className="mb-12 relative group">
          <div className="absolute -inset-1 bg-linear-to-r from-indigo-500 to-purple-600 rounded-2xl opacity-20 group-hover:opacity-40 blur transition duration-500" />

          <div className="relative bg-gray-900/80 backdrop-blur-xl border border-white/10 rounded-2xl p-6 md:p-8 overflow-hidden">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
              <div>
                <h2 className="text-2xl font-bold flex items-center gap-3">
                  <span className="flex items-center justify-center w-8 h-8 rounded-full bg-indigo-500/20 text-indigo-400 text-sm font-bold border border-indigo-500/30">
                    1
                  </span>
                  Copy Script
                </h2>
                <p className="text-gray-400 text-sm mt-1 ml-11">
                  Paste this before the{" "}
                  <code className="bg-gray-800 px-1 py-0.5 rounded text-gray-300">
                    &lt;/body&gt;
                  </code>{" "}
                  tag.
                </p>
              </div>

              <button
                onClick={copyToClipboard}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium transition-all duration-300 shadow-lg cursor-pointer ${
                  copied
                    ? "bg-green-500/10 text-green-400 border border-green-500/20"
                    : "bg-indigo-600 hover:bg-indigo-500 text-white shadow-indigo-500/20"
                }`}
              >
                {copied ? (
                  <>
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    <span>Copied!</span>
                  </>
                ) : (
                  <>
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
                      />
                    </svg>
                    <span>Copy Code</span>
                  </>
                )}
              </button>
            </div>

            {/* Code Editor UI */}
            <div className="bg-[#0f1117] rounded-xl border border-gray-800 overflow-hidden shadow-2xl">
              <div className="flex items-center px-4 py-3 bg-[#161b22] border-b border-gray-800 gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500/50" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
                <div className="w-3 h-3 rounded-full bg-green-500/50" />
                <span className="ml-2 text-xs text-gray-500 font-mono">
                  embed.js
                </span>
              </div>
              <div className="p-5 overflow-x-auto">
                <pre className="font-mono text-sm leading-relaxed text-gray-300">
                  <code>
                    <span className="text-pink-400">&lt;script</span> <br />
                    <span className="text-indigo-400 ml-4">data-owner-id</span>=
                    <span className="text-emerald-400">
                      &quot;{dataOwnerId}&quot;
                    </span>
                    <br />
                    <span className="text-indigo-400 ml-4">src</span>=
                    <span className="text-emerald-400">
                      &quot;{process.env.NEXT_PUBLIC_APP_URL}/chatBot.js&quot;
                    </span>
                    <br />
                    <span className="text-pink-400">&gt;&lt;/script&gt;</span>
                  </code>
                </pre>
              </div>
            </div>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* --- STEP 2 --- */}
          <motion.div
            variants={itemVariants}
            className="bg-gray-900/60 backdrop-blur-lg border border-white/5 rounded-2xl p-6 hover:border-white/10 transition-colors"
          >
            <h2 className="text-xl font-bold flex items-center gap-3 mb-4">
              <span className="flex items-center justify-center w-8 h-8 rounded-full bg-gray-800 text-gray-300 text-sm font-bold border border-gray-700">
                2
              </span>
              Placement Guide
            </h2>
            <p className="text-gray-400 text-sm mb-4 leading-relaxed">
              Open your website&#39;s{" "}
              <code className="text-orange-300">index.html</code>. Paste the
              code at the very end of the body section.
            </p>
            <div className="bg-black/50 rounded-lg p-4 border border-gray-800 font-mono text-xs text-gray-500">
              ...
              <br />
              &lt;body&gt;
              <br />
              <span className="text-gray-700 pl-4">
                &lt;!-- Your Content --&gt;
              </span>
              <br />
              <span className="text-green-500/50 pl-4">
                &lt;!-- Paste Script Here --&gt;
              </span>
              <br />
              &lt;/body&gt;
              <br />
              &lt;/html&gt;
            </div>
          </motion.div>

          {/* --- STEP 3 --- */}
          <motion.div
            variants={itemVariants}
            className="bg-gray-900/60 backdrop-blur-lg border border-white/5 rounded-2xl p-6 hover:border-white/10 transition-colors"
          >
            <h2 className="text-xl font-bold flex items-center gap-3 mb-4">
              <span className="flex items-center justify-center w-8 h-8 rounded-full bg-gray-800 text-gray-300 text-sm font-bold border border-gray-700">
                3
              </span>
              Live Verification
            </h2>
            <p className="text-gray-400 text-sm mb-4">
              Refresh your website. You should see the bubble immediately.
            </p>
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-sm text-gray-300">
                <div className="w-5 h-5 rounded-full bg-green-500/20 flex items-center justify-center">
                  <svg
                    className="w-3 h-3 text-green-400"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={3}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
                Zero configuration needed
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-300">
                <div className="w-5 h-5 rounded-full bg-green-500/20 flex items-center justify-center">
                  <svg
                    className="w-3 h-3 text-green-400"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={3}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
                Linked to your specific Owner ID
              </div>
            </div>
          </motion.div>
        </div>

        {/* --- INFO BOX --- */}
        <motion.div
          variants={itemVariants}
          className="mt-8 p-4 rounded-xl bg-orange-500/5 border border-orange-500/10 flex gap-4 items-start"
        >
          <svg
            className="w-6 h-6 text-orange-400 shrink-0"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          <div>
            <h4 className="text-orange-200 font-medium text-sm">
              Security Note
            </h4>
            <p className="text-orange-200/60 text-xs mt-1">
              Ensure your website domain is whitelisted in your dashboard
              settings to prevent unauthorized usage of your bot quota.
            </p>
          </div>
        </motion.div>
      </motion.div>
    </main>
  );
};

export default EmbedClient;
