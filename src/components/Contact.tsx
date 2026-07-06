"use client";
import { Mail, GitBranch, MapPin } from "lucide-react";


export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mx-auto text-center">
          <p
            className="text-xs font-semibold tracking-widest uppercase mb-3"
            style={{ color: "var(--teal-light)" }}
          >
            Contact
          </p>
          <h2
            className="text-3xl sm:text-4xl font-bold mb-4"
            style={{ fontFamily: "Syne, sans-serif", color: "var(--navy)" }}
          >
            Let&apos;s work together
          </h2>
          <p className="text-gray-500 leading-relaxed mb-10" style={{ textAlign: "justify" }}>
            I&apos;m open to opportunities in web development, automation, and AI
            integration. Feel free to reach out, I reply within a day.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <a
              href="mailto:laura.acevedogon@gmail.com"
              className="flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-white transition-opacity hover:opacity-90 w-full sm:w-auto justify-center"
              style={{ background: "var(--teal-light)" }}
            >
              <Mail size={16} />
              laura.acevedogon@gmail.com
            </a>
          </div>

          <div className="flex items-center justify-center gap-8">
            <a
              href="https://linkedin.com/in/laura-acevedo-g"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm text-gray-500 hover:text-gray-800 transition-colors"
            >
              {/* <Linkedin size={18} />
              LinkedIn
            </a>
            <a
              href="https://github.com/laura-acevedo-g"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm text-gray-500 hover:text-gray-800 transition-colors"
            > */}
              <GitBranch size={18} />
              GitHub
            </a>
            <span className="flex items-center gap-2 text-sm text-gray-400">
              <MapPin size={16} />
              Medellín, Colombia
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
