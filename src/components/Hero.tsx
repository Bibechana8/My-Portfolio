"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { FaGithub, FaLinkedin, FaFacebook, FaInstagram } from "react-icons/fa";

export default function Hero() {
  return (
    <section
      className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden"
      id="home"
    >
      {/* Background decoration */}
      <div className="absolute top-0 right-0 -z-10 translate-x-1/3 -translate-y-1/4">
        <div className="w-[600px] h-[600px] rounded-full bg-indigo-100/50 blur-3xl opacity-50" />
      </div>
      <div className="absolute bottom-0 left-0 -z-10 -translate-x-1/3 translate-y-1/4">
        <div className="w-[500px] h-[500px] rounded-full bg-blue-100/50 blur-3xl opacity-50" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 mb-6 leading-tight">
              I build modern, useful{" "}
              <span className="text-indigo-600">web experiences</span> that feel
              clear and polished.
            </h1>

            <p className="text-lg sm:text-xl text-slate-600 mb-8 max-w-2xl leading-relaxed">
              I am Bibechana, a CS student who turns ideas into responsive
              interfaces and practical back-end projects. I care about strong
              spacing, readable structure, and products that are easy to
              maintain.
            </p>

            <div className="flex flex-wrap gap-4 mb-8">
              <a
                href="#projects"
                className="inline-flex items-center justify-center px-6 py-3 border border-transparent rounded-full shadow-sm text-base font-medium text-white bg-indigo-600 hover:bg-indigo-700 transition-colors group"
              >
                View Projects
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center justify-center px-6 py-3 border border-slate-200 rounded-full shadow-sm text-base font-medium text-slate-700 bg-white hover:bg-slate-50 transition-colors"
              >
                Contact Me
              </a>
            </div>

            <div className="flex items-center gap-4">
              <span className="text-sm font-semibold text-slate-500 uppercase tracking-wider">
                {" "}
                Connect with me:{" "}
              </span>
              <div className="flex gap-4">
                <a
                  href="https://github.com/Bibechana8"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-400 hover:text-indigo-600 transition-colors"
                  aria-label="GitHub"
                >
                  <FaGithub className="w-6 h-6" />
                </a>
                <a
                  href="https://www.linkedin.com/in/bibechana-poudel-571b94424/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-400 hover:text-blue-600 transition-colors"
                  aria-label="LinkedIn"
                >
                  <FaLinkedin className="w-6 h-6" />
                </a>
                <a
                  href="https://www.facebook.com/bibechana.poudel.31/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-400 hover:text-blue-600 transition-colors"
                  aria-label="Facebook"
                >
                  <FaFacebook className="w-6 h-6" />
                </a>
                <a
                  href="https://www.instagram.com/poudelbibechana/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-400 hover:text-pink-600 transition-colors"
                  aria-label="Instagram"
                >
                  <FaInstagram className="w-6 h-6" />
                </a>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative lg:ml-auto"
          >
            <div className="relative w-full max-w-md mx-auto aspect-square rounded-2xl bg-gradient-to-br from-indigo-50 to-white border border-slate-100 shadow-xl overflow-hidden p-8 flex flex-col gap-4">
              <div className="w-full h-8 bg-slate-100 rounded-md flex items-center px-3 gap-2">
                <div className="w-3 h-3 rounded-full bg-red-400" />
                <div className="w-3 h-3 rounded-full bg-amber-400" />
                <div className="w-3 h-3 rounded-full bg-green-400" />
              </div>
              <div className="flex-1 flex gap-4">
                <div className="w-1/3 bg-slate-100 rounded-md p-3 flex flex-col gap-2">
                  <div className="w-full h-2 bg-slate-200 rounded-full" />
                  <div className="w-2/3 h-2 bg-slate-200 rounded-full" />
                  <div className="w-4/5 h-2 bg-slate-200 rounded-full mt-4" />
                  <div className="w-full h-2 bg-slate-200 rounded-full" />
                </div>
                <div className="w-2/3 bg-indigo-50/50 rounded-md border border-indigo-100/50 p-4 flex flex-col gap-3">
                  <div className="w-full aspect-video bg-indigo-100 rounded-md mb-2" />
                  <div className="w-1/2 h-4 bg-indigo-200 rounded-full" />
                  <div className="w-full h-2 bg-slate-200 rounded-full mt-2" />
                  <div className="w-full h-2 bg-slate-200 rounded-full" />
                  <div className="w-3/4 h-2 bg-slate-200 rounded-full" />
                  <div className="mt-auto flex justify-end">
                    <div className="w-16 h-6 bg-indigo-500 rounded-full" />
                  </div>
                </div>
              </div>

              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{
                  repeat: Infinity,
                  duration: 4,
                  ease: "easeInOut",
                }}
                className="absolute top-12 -right-4 bg-white px-4 py-2 rounded-full shadow-lg border border-slate-100 font-medium text-sm flex items-center gap-2"
              >
                <div className="w-2 h-2 rounded-full bg-blue-500" /> React
              </motion.div>
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{
                  repeat: Infinity,
                  duration: 5,
                  ease: "easeInOut",
                  delay: 1,
                }}
                className="absolute bottom-12 -left-4 bg-white px-4 py-2 rounded-full shadow-lg border border-slate-100 font-medium text-sm flex items-center gap-2"
              >
                <div className="w-2 h-2 rounded-full bg-green-500" /> Django
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
