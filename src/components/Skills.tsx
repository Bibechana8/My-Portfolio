"use client";

import { motion, Variants } from "framer-motion";
import {
  Code2,
  FileCode2,
  Database,
  Smartphone,
  GitBranch,
  Lightbulb,
  Layout,
  Rocket,
  Settings,
} from "lucide-react";

export default function Skills() {
  const skills = [
    { name: "React", icon: Code2, color: "text-blue-500", bg: "bg-blue-50" },
    { name: "JavaScript", icon: FileCode2, color: "text-yellow-500", bg: "bg-yellow-50" },
    { name: "Python", icon: Code2, color: "text-blue-600", bg: "bg-blue-50" },
    { name: "Django", icon: Database, color: "text-green-700", bg: "bg-green-50" },
    { name: "HTML/CSS", icon: Layout, color: "text-orange-500", bg: "bg-orange-50" },
    { name: "REST APIs", icon: Settings, color: "text-slate-600", bg: "bg-slate-100" },
    { name: "Responsive Design", icon: Smartphone, color: "text-purple-500", bg: "bg-purple-50" },
    { name: "Git & GitHub", icon: GitBranch, color: "text-slate-800", bg: "bg-slate-100" },
    { name: "Problem Solving", icon: Lightbulb, color: "text-amber-500", bg: "bg-amber-50" },
    { name: "UI Planning", icon: Layout, color: "text-pink-500", bg: "bg-pink-50" },
    { name: "Deployment", icon: Rocket, color: "text-indigo-500", bg: "bg-indigo-50" },
  ];

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } },
  };

  return (
    <section className="py-20 bg-slate-50" id="skills">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-bold text-indigo-600 uppercase tracking-wide mb-2">
            My Toolbox
          </h2>
          <h3 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-6">
            Technologies & Skills
          </h3>
          <p className="text-lg text-slate-600">
            A blend of front-end finesse and back-end logic. I use these tools to build full-stack applications from the ground up.
          </p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
        >
          {skills.map((skill, index) => {
            const Icon = skill.icon;
            return (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ y: -5, scale: 1.02 }}
                className="bg-white rounded-xl p-6 shadow-sm border border-slate-100 flex flex-col items-center text-center gap-4 transition-shadow hover:shadow-md cursor-default"
              >
                <div className={`p-4 rounded-full ${skill.bg} ${skill.color}`}>
                  <Icon className="w-8 h-8" />
                </div>
                <span className="font-semibold text-slate-800">{skill.name}</span>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
