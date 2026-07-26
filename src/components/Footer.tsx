"use client";

import { Mail } from "lucide-react";
import { FaGithub, FaLinkedin, FaFacebook, FaInstagram } from "react-icons/fa";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { name: "GitHub", url: "https://github.com/Bibechana8", icon: FaGithub },
    { name: "LinkedIn", url: "https://www.linkedin.com/in/bibechana-poudel-571b94424/", icon: FaLinkedin },
    { name: "Facebook", url: "https://www.facebook.com/bibechana.poudel.31/", icon: FaFacebook },
    { name: "Instagram", url: "https://www.instagram.com/poudelbibechana/", icon: FaInstagram },
  ];

  return (
    <footer className="bg-slate-900 text-slate-300 py-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          <div className="lg:col-span-2">
            <a href="#" className="text-2xl font-bold tracking-tighter text-white flex items-center gap-2 mb-6">
              
              Bibechana Poudel<span className="text-indigo-500"></span>
            </a>
            <p className="text-slate-400 max-w-md mb-6 leading-relaxed">
              A computer science student turning ideas into responsive interfaces and practical back-end projects. Available for collaborations and new opportunities.
            </p>
            <a
              href="mailto:bibechanapoudel4@gmail.com"
              className="inline-flex items-center text-white bg-slate-800 hover:bg-indigo-600 px-6 py-3 rounded-full transition-colors duration-300"
            >
              <Mail className="w-5 h-5 mr-2" />
              bibechanapoudel4@gmail.com
            </a>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              <li><a href="#home" className="hover:text-indigo-400 transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-indigo-400 transition-colors">About</a></li>
              <li><a href="#skills" className="hover:text-indigo-400 transition-colors">Skills</a></li>
              <li><a href="#projects" className="hover:text-indigo-400 transition-colors">Projects</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6">Social</h4>
            <div className="flex gap-4">
              {socialLinks.map((link) => {
                const Icon = link.icon;
                return (
                  <a
                    key={link.name}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-indigo-600 hover:text-white transition-all duration-300"
                    aria-label={link.name}
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-500">
          <p>&copy; {currentYear} Bibechana. All rights reserved.</p>
          <p>Designed & Built with Next.js and Tailwind CSS</p>
        </div>
      </div>
    </footer>
  );
}
