"use client";

import { motion } from "framer-motion";
import { ExternalLink, Folder } from "lucide-react";
import { FaGithub } from "react-icons/fa";

export default function Projects() {
  const projects = [
    
    {
      title: "Library and Book Management System",
      type: "Django Full-Stack",
      stack: ["Python", "Django", "HTML", "CSS"],
      summary: "An app with user authentication, form validation, and a dashboard for profile updates.",
      // live: "https://example.com/studysync",
      github: "https://github.com/Bibechana8/Django",
    },
    {
      title: "Fullstack TweetList Application",
      type: "Django Full-Stack",
      stack: ["Python", "Django", "HTML", "CSS"],
      summary: "A social media-like application featuring user authentication, tweet creation, and responsive design.",
      // live: "https://example.com/tweetlist",
      github: "https://github.com/Bibechana8/Django_project",
    },
    {
      title: "Amazon Clone",
      type: "Frontend Project",
      stack: ["HTML", "CSS"],
      summary: "A simple storefront concept with categories, product cards, and basic filtering.",
      // live: "https://example.com/campusconnect",
      github: "https://github.com/Bibechana8/AMAZONE---CLONE",
    },
    {
      title: "TaskFlow TO-DO",
      type: "React Project",
      stack: ["React", "HTML", "CSS"],
      summary: "A clean and responsive to-do list app focused on quick interaction and status visibility.",
      // live: "https://example.com/taskflow",
      github: "https://github.com/Bibechana8/React.js_tutorial",
    },
    {
      title: "Snake Game",
      type: "Python Project",
      stack: ["Python", "Pygame"],
      summary: "A classic snake game with background music, score tracking, and smooth controls.",
      // live: "https://example.com/snakegame",
      github: "https://github.com/Bibechana8/PYTHON",
    },
    
    {
      title: "Interactive Mini-Game",
      type: "JavaScript Project",
      stack: ["JavaScript", "HTML", "CSS"],
      summary: "A responsive mini-game featuring interactive browser elements and engaging logic.",
      // live: "https://example.com/mini-game",
      github: "https://github.com/Bibechana8/my-first-mini-game.",
    },
  ];

  return (
    <section className="py-20 bg-white" id="projects">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-sm font-bold text-indigo-600 uppercase tracking-wide mb-2">
              Portfolio
            </h2>
            <h3 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4">
              Featured Projects
            </h3>
            <p className="text-lg text-slate-600">
              Student work and experiments built from real learning and practice, spanning front-end interfaces to full-stack Django applications.
            </p>
          </div>
          <a
            href="https://github.com/Bibechana8"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center text-indigo-600 font-semibold hover:text-indigo-700 transition-colors"
          >
            View GitHub Profile <ExternalLink className="ml-2 w-4 h-4" />
          </a>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              className="group bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col h-full"
            >
              <div className="p-8 flex flex-col h-full">
                <div className="flex justify-between items-start mb-6">
                  <div className="p-3 bg-indigo-50 text-indigo-600 rounded-lg">
                    <Folder className="w-8 h-8" />
                  </div>
                  <div className="flex gap-3 text-slate-400">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-indigo-600 transition-colors"
                      aria-label="GitHub Repository"
                    >
                      <FaGithub className="w-6 h-6" />
                    </a>
                    {/* <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-indigo-600 transition-colors"
                      aria-label="Live Demo"
                    >
                      <ExternalLink className="w-6 h-6" />
                    </a> */}
                  </div>
                </div>

                <h4 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-indigo-600 transition-colors">
                  {project.title}
                </h4>
                <p className="text-sm text-indigo-600 font-medium mb-4">{project.type}</p>
                <p className="text-slate-600 mb-8 flex-grow leading-relaxed">{project.summary}</p>

                <div className="flex flex-wrap gap-2 mt-auto pt-6 border-t border-slate-100">
                  {project.stack.map((tech, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 bg-slate-50 text-slate-600 text-xs font-semibold rounded-full border border-slate-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
