"use client";

import { motion } from "framer-motion";
import { CheckCircle2, User, Code, Laptop } from "lucide-react";

export default function About() {
  const focusItems = [
    "Modern React & Django development",
    "Beautiful, user-focused UI/UX design",
    "Secure and scalable web applications",
    "Clean, maintainable code architecture",
  ];

  return (
    <section className="py-24 bg-white" id="about">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-bold text-indigo-600 uppercase tracking-wide mb-2">
            About Me
          </h2>
          <h3 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-6">
            Building interfaces with intention
          </h3>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Description */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 space-y-6 text-lg text-slate-600 leading-relaxed"
          >
            <p>
              Hi, I'm{" "}
              <span className="font-semibold text-indigo-600">Bibechana</span>,
              a Computer Science student passionate about building modern web
              applications with clean design and reliable back-end systems.
            </p>

            <p>
              I work primarily with{" "}
              <span className="font-semibold text-slate-800">
                React, Next.js, Python, and Django
              </span>
              , creating fast, responsive, and secure applications that deliver
              a great user experience.
            </p>

            <p>
              I enjoy turning ideas into polished digital products by combining
              thoughtful UI/UX, scalable architecture, and clean, maintainable
              code.
            </p>

            <div className="pt-6 grid sm:grid-cols-3 gap-6">
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 flex flex-col items-center text-center">
                <User className="w-8 h-8 text-indigo-500 mb-3" />
                <h4 className="font-bold text-slate-900">CS Student</h4>
                <p className="text-sm text-slate-500 mt-1">Always learning</p>
              </div>
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 flex flex-col items-center text-center">
                <Code className="w-8 h-8 text-indigo-500 mb-3" />
                <h4 className="font-bold text-slate-900">Full-Stack</h4>
                <p className="text-sm text-slate-500 mt-1">React & Django</p>
              </div>
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 flex flex-col items-center text-center">
                <Laptop className="w-8 h-8 text-indigo-500 mb-3" />
                <h4 className="font-bold text-slate-900">UI/UX</h4>
                <p className="text-sm text-slate-500 mt-1">Practical design</p>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Current Focus */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="lg:col-span-5 bg-indigo-50 rounded-3xl p-8 md:p-10 border border-indigo-100 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-200/50 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
            <h4 className="text-2xl font-bold text-indigo-900 mb-8 relative z-10">
              My Current Focus
            </h4>
            <ul className="space-y-6 relative z-10">
              {focusItems.map((item, index) => (
                <li
                  key={index}
                  className="flex items-start bg-white/60 p-4 rounded-xl border border-white"
                >
                  <CheckCircle2 className="w-6 h-6 text-indigo-600 mr-4 flex-shrink-0 mt-0.5" />
                  <span className="text-indigo-950 font-medium">{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
