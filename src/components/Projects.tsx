"use client";

const projects = [
  {
    category: "Web Platform & AI",
    title: "Colombian Sign Language Translator",
    description:
      "Accessibility platform for real-time translation between spoken language and Colombian Sign Language. I built the full web platform, frontend, backend API, and model integration, and also developed the CNN–LSTM that powers the recognition. Part of an active research project at Universidad de Antioquia.",
    tags: ["Next.js", "FastAPI", "TensorFlow", "OpenCV", "MediaPipe", "Scrum"],
    highlight: true,
    github: "https://github.com/laura-acevedo-g",
  },
  {
    category: "Automation & Integrations",
    title: "AI Automation Workflows",
    description:
      "Automation flows connecting platforms and reducing manual work: API integrations, LLM-assisted data processing, database sync across systems, and agent pipelines built with n8n and Python.",
    tags: ["n8n", "Python", "LLM APIs", "PostgreSQL", "MongoDB"],
    highlight: false,
    github: "https://github.com/laura-acevedo-g",
  },
  {
    category: "Computer Vision",
    title: "Avocado Quality Classification",
    description:
      "Two computer vision models, one optimized for accuracy and one for deployment constraints, that classify avocado quality from images. Built end-to-end with evaluation across precision, recall, and F1.",
    tags: ["scikit-learn", "CNN", "OpenCV", "Python", "Pandas"],
    highlight: false,
    github: "https://github.com/laura-acevedo-g",
  },
  {
    category: "Bioinformatics & ML",
    title: "Probiotic Drug Repositioning",
    description:
      "ML model to identify new therapeutic applications for probiotic drugs using supervised learning on molecular interaction data. The biology background changed how I approached feature selection.",
    tags: ["scikit-learn", "PCA", "Bioinformatics", "Pandas"],
    highlight: false,
    github: "https://github.com/laura-acevedo-g",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-24" style={{ background: "var(--off-white)" }}>
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="mb-14">
          <p className="text-xs font-semibold uppercase mb-3"
            style={{ color: "var(--teal-light)", letterSpacing: "0.12em" }}>
            Work
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold"
            style={{ fontFamily: "Syne, sans-serif", color: "var(--navy)" }}>
            Selected projects
          </h2>
        </div>

        {projects.filter(p => p.highlight).map(p => (
          <div key={p.title}
            className="project-card bg-white rounded-2xl p-7 border mb-6"
            style={{ borderColor: "var(--teal-light)", borderWidth: "1.5px" }}>
            <div className="flex items-center gap-3 mb-3">
              <span className="text-xs font-semibold uppercase"
                style={{ color: "var(--teal-light)", letterSpacing: "0.1em" }}>
                {p.category}
              </span>
              <span className="text-xs font-medium px-2.5 py-0.5 rounded-full"
                style={{ background: "var(--teal-muted)", color: "var(--teal)" }}>
                Featured
              </span>
            </div>
            <h3 className="text-xl font-bold mb-2"
              style={{ fontFamily: "Syne, sans-serif", color: "var(--navy)" }}>
              {p.title}
            </h3>
            <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--text-muted)" }}>
              {p.description}
            </p>
            <div className="flex flex-wrap gap-2 mb-4">
              {p.tags.map(t => <span key={t} className="tech-tag">{t}</span>)}
            </div>
            {/* GitHub link removed from project card (kept header GitHub icon) */}
          </div>
        ))}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {projects.filter(p => !p.highlight).map(p => (
            <div key={p.title}
              className="project-card bg-white rounded-2xl p-5 border flex flex-col"
              style={{ borderColor: "var(--border)" }}>
              <span className="text-xs font-semibold uppercase mb-2"
                style={{ color: "var(--teal-light)", letterSpacing: "0.1em" }}>
                {p.category}
              </span>
              <h3 className="text-base font-bold mb-2"
                style={{ fontFamily: "Syne, sans-serif", color: "var(--navy)" }}>
                {p.title}
              </h3>
              <p className="text-sm leading-relaxed mb-4 flex-1"
                style={{ color: "var(--text-muted)" }}>
                {p.description}
              </p>
              <div className="flex flex-wrap gap-1.5 mb-4">
                {p.tags.map(t => <span key={t} className="tech-tag">{t}</span>)}
              </div>
              {/* GitHub link removed from project card (kept header GitHub icon) */}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}