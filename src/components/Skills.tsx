"use client";

const skillGroups = [
  {
    title: "Web Development",
    icon: "⌨",
    skills: ["React", "Next.js", "TypeScript", "FastAPI", "Python", "REST APIs", "PostgreSQL", "MongoDB", "Git"],
  },
  {
    title: "Automation & Integrations",
    icon: "⚡",
    skills: ["n8n", "API Integrations", "Workflow Design", "AI Agents", "LLMs", "System Sync", "Python scripts"],
  },
  {
    title: "AI & Machine Learning",
    icon: "◈",
    skills: ["TensorFlow", "Keras", "PyTorch", "scikit-learn", "Prompt Engineering", "GPT / LLMs", "MLOps basics"],
  },
  {
    title: "Data & Visualization",
    icon: "◻",
    skills: ["Pandas", "NumPy", "Matplotlib", "Seaborn", "Power BI", "SQL", "Jupyter"],
  },
  {
    title: "Cloud & DevOps",
    icon: "☁",
    skills: ["GCP", "AWS", "Azure", "Docker", "Vercel", "Scrum / Agile"],
  },
  {
    title: "Other Tools",
    icon: "◇",
    skills: ["Figma", "Excel advanced", "C++", "OpenCV", "MediaPipe", "Technical documentation"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-24" style={{ background: "var(--off-white)" }}>
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="mb-14">
          <p className="text-xs font-semibold uppercase mb-3"
            style={{ color: "var(--teal-light)", letterSpacing: "0.12em" }}>
            Skills
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold"
            style={{ fontFamily: "Syne, sans-serif", color: "var(--navy)" }}>
            Skills & tools
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {skillGroups.map(group => (
            <div key={group.title} className="bg-white rounded-2xl p-6 border"
              style={{ borderColor: "var(--border)" }}>
              <div className="flex items-center gap-3 mb-3">
                <div className="text-2xl" aria-hidden>
                  {group.icon}
                </div>
                <h3 className="text-lg font-bold" style={{ color: "var(--navy)" }}>{group.title}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {group.skills.map(s => (
                  <span key={s} className="tech-tag">{s}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}