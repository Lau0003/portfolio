"use client";
import { ArrowDown, GitBranch, Mail } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="hero"
      className="min-h-screen flex items-center pt-16"
      style={{ background: "var(--off-white)" }}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 w-full py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

          {/* Text */}
          <div className="fade-up order-2 md:order-1">
            <p className="text-sm font-medium uppercase mb-4"
              style={{ color: "var(--teal-light)", letterSpacing: "0.12em" }}>
              Located in Medellín, Colombia
            </p>
            <h1 className="text-5xl sm:text-6xl font-bold leading-tight mb-5"
              style={{ fontFamily: "Syne, sans-serif", color: "var(--navy)" }}>
              Laura<br />Acevedo
              <span className="dot-accent" />
            </h1>

            <p className="text-lg font-medium mb-3"
              style={{ color: "var(--teal-light)" }}>
              Web Developer · AI Developer · Automation Developer
            </p>

            <p className="text-base leading-relaxed mb-8 max-w-md"
              style={{ color: "var(--text-muted)", textAlign: "justify" }}>
              I build web platforms, develop AI-powered solutions, and design
              automation workflows. I am a Systems Technologist and Bioengineer, which means I work on technical problems with real-world context.
            </p>

            <div className="flex flex-wrap gap-3 mb-10">
              <a href="#projects"
                className="px-6 py-3 rounded-full text-sm font-semibold text-white transition-opacity hover:opacity-90"
                style={{ background: "var(--teal-light)" }}>
                See my work
              </a>
              <a href="#contact"
                className="px-6 py-3 rounded-full text-sm font-semibold border transition-all hover:bg-gray-50"
                style={{ borderColor: "var(--border)", color: "var(--text-main)" }}>
                Get in touch
              </a>
            </div>

            <div className="flex items-center gap-5">
              <a href="https://github.com/laura-acevedo-g" target="_blank" rel="noopener noreferrer"
                style={{ color: "#9CA3AF" }}
                onMouseEnter={e => (e.currentTarget.style.color = "#111827")}
                onMouseLeave={e => (e.currentTarget.style.color = "#9CA3AF")}
                aria-label="GitHub">
                <GitBranch size={20} />
              </a>

              {/* <a href="https://linkedin.com/in/laura-acevedo-g" target="_blank" rel="noopener noreferrer"
                style={{ color: "#9CA3AF" }}
                onMouseEnter={e => (e.currentTarget.style.color = "#111827")}
                onMouseLeave={e => (e.currentTarget.style.color = "#9CA3AF")}
                aria-label="LinkedIn">

                <Linkedin size={20} />
              </a> */}



              <a href="mailto:laura.acevedogon@gmail.com"
                style={{ color: "#9CA3AF" }}
                onMouseEnter={e => (e.currentTarget.style.color = "#111827")}
                onMouseLeave={e => (e.currentTarget.style.color = "#9CA3AF")}
                aria-label="Email">
                <Mail size={20} />
              </a>
            </div>
          </div>

          {/* Photo */}
          <div className="order-1 md:order-2 flex justify-center md:justify-end fade-up"
            style={{ animationDelay: "0.15s" }}>
            <div className="relative">
              <div className="absolute -bottom-4 -right-4 w-28 h-28 rounded-2xl -z-10"
                style={{ background: "var(--teal-muted)" }} />
              <div className="absolute -top-4 -left-4 w-20 h-20 rounded-xl -z-10"
                style={{ background: "var(--teal-muted)", opacity: 0.6 }} />
              <div className="w-72 h-72 sm:w-80 sm:h-80 rounded-full overflow-hidden border-4 border-white"
                style={{ boxShadow: "0 20px 60px rgba(15,110,86,0.15)" }}>
                <img
                  src="/profile.jpg"
                  alt="Laura Acevedo González"
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              </div>
            </div>
          </div>
        </div>

        <div className="flex justify-center mt-16 animate-bounce">
          <a href="#about" aria-label="Scroll down">
            <ArrowDown size={20} style={{ color: "#D1D5DB" }} />
          </a>
        </div>
      </div>
    </section>
  );
}