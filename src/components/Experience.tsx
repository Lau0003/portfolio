"use client";

const experience = [
  {
    role: "AI Automation Engineer (Contractor)",
    org: "Universidad de Antioquia",
    period: "Jun 2025 – Jun 2026",
    bullets: [
      "Design and implement automated workflows with n8n and Python to streamline repetitive operations and reduce manual overhead.",
      "Integrate AI agents and Large Language Models (LLMs) into daily processes to optimize data handling and improve team efficiency.",
      "Manage database operations and connect external APIs to keep information synchronized across platforms.",
    ],
  },
  {
    role: "Full Stack Web Developer (Contractor)",
    org: "Universidad de Antioquia",
    period: "May 2024 – Jun 2025",
    bullets: [
      "Built and maintained responsive frontend interfaces using React and Next.js, and architected backend services and RESTful APIs with FastAPI and Python.",
      "Managed project version control with Git and collaborated in agile environments to deliver consistent software updates.",
      "Developed and integrated the CNN–LSTM model for real-time sign language recognition into the web platform, optimizing the preprocessing pipeline with OpenCV and MediaPipe.",
    ],
  },
  {
    role: "Competitive Programming Instructor",
    org: "Vivero del Software · Medellín",
    period: "Jan – Jul 2023",
    bullets: [
      "Designed and taught a practical curriculum in C++ and Python for high school students, covering data structures, optimization algorithms, and efficient problem solving.",
    ],
  },
  {
    role: "Statistics Teaching Assistant",
    org: "Institución Universitaria Salazar y Herrera",
    period: "Jan – Jun 2023",
    bullets: [
      "Facilitated exploratory data analysis sessions with Python (Pandas, Matplotlib), helping students connect statistical theory to real datasets.",
    ],
  },
];

const education = [
  { degree: "Bioengineering", institution: "Universidad de Antioquia · Medellín", period: "2022 – 2026/2027 (in progress)" },
  { degree: "Systems Technology", institution: "Institución Universitaria Salazar y Herrera", period: "2022 – 2025" },
];

const courses = [
  { name: "Deep Learning Specialization (3 courses)", org: "deeplearning.ai / Coursera", year: "2024–2025" },
  { name: "AI Diploma: ML Engineer Junior", org: "Cymetria / Alcaldía de Medellín", year: "2025" },
  { name: "Python for Data Science & AI", org: "Udemy", year: "2024" },
  { name: "Git & Version Control", org: "Udemy", year: "2024" },
  { name: "Machine Learning A–Z", org: "Udemy", year: "2024" },
];

export default function Experience() {
  return (
    <section id="experience" className="py-24" style={{ background: "var(--off-white)" }}>
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-16">

          <div className="lg:col-span-3">
            <p className="text-xs font-semibold tracking-widest uppercase mb-3"
              style={{ color: "var(--teal-light)", letterSpacing: "0.12em" }}>
              Experience
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold mb-10"
              style={{ fontFamily: "Syne, sans-serif", color: "var(--navy)" }}>
              Where I&apos;ve worked
            </h2>

            <div className="relative">
              <div className="absolute left-0 top-2 bottom-2 w-px"
                style={{ background: "var(--border)" }} />
              <div className="flex flex-col gap-10 pl-7">
                {experience.map((e) => (
                  <div key={e.role} className="relative">
                    <div className="absolute -left-7 top-1.5 w-3 h-3 rounded-full border-2 border-white"
                      style={{ background: "var(--teal-light)" }} />
                    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5 mb-1">
                      <h3 className="font-semibold text-base"
                        style={{ fontFamily: "Syne, sans-serif", color: "var(--navy)" }}>
                        {e.role}
                      </h3>
                    </div>
                    <p className="text-sm mb-1" style={{ color: "var(--text-muted)" }}>{e.org}</p>
                    <p className="text-xs font-medium mb-3" style={{ color: "var(--teal)" }}>
                      {e.period}
                    </p>
                      <ul className="flex flex-col gap-2">
                      {e.bullets.map((b, i) => (
                        <li key={i} className="flex gap-2 text-sm leading-relaxed"
                          style={{ color: "var(--text-muted)", textAlign: "justify" }}>
                          <span className="mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0"
                            style={{ background: "var(--teal-muted)", outline: "1.5px solid var(--teal-light)" }} />
                          {b}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-2 flex flex-col gap-12">
            <div>
              <p className="text-xs font-semibold tracking-widest uppercase mb-3"
                style={{ color: "var(--teal-light)", letterSpacing: "0.12em" }}>
                Education
              </p>
              <h2 className="text-3xl font-bold mb-8"
                style={{ fontFamily: "Syne, sans-serif", color: "var(--navy)" }}>
                Degrees
              </h2>
              <div className="flex flex-col gap-5">
                {education.map((e) => (
                  <div key={e.degree} className="p-4 rounded-xl border"
                    style={{ borderColor: "var(--border)", background: "white" }}>
                    <p className="font-semibold text-sm mb-0.5" style={{ color: "var(--navy)" }}>
                      {e.degree}
                    </p>
                    <p className="text-xs mb-1" style={{ color: "var(--text-muted)" }}>{e.institution}</p>
                    <p className="text-xs font-medium" style={{ color: "var(--teal)" }}>{e.period}</p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <p className="text-xs font-semibold tracking-widest uppercase mb-3"
                style={{ color: "var(--teal-light)", letterSpacing: "0.12em" }}>
                Courses & Certifications
              </p>
              <div className="flex flex-col gap-3">
                {courses.map((c) => (
                  <div key={c.name} className="flex gap-3 items-start">
                    <div className="mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0"
                      style={{ background: "var(--teal-light)" }} />
                    <div>
                      <p className="text-sm font-medium" style={{ color: "var(--navy)" }}>{c.name}</p>
                      <p className="text-xs" style={{ color: "var(--text-muted)" }}>
                        {c.org} · {c.year}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-4 rounded-xl border"
              style={{ borderColor: "var(--teal-light)", background: "var(--teal-muted)" }}>
              <p className="text-sm font-semibold mb-1" style={{ color: "var(--teal)" }}>
                🏆 ICPC: Regional & National
              </p>
              <p className="text-xs" style={{ color: "var(--teal)" }}>
                Qualified to the national final in 2025. Three consecutive editions (2023, 2024, 2025).
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}