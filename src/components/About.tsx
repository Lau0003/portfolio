export default function About() {
  const facts = [
    { value: "3+", label: "ML projects shipped" },
    { value: "3×", label: "ICPC qualifier" },
    { value: "C1", label: "English level" },
    { value: "2", label: "Degrees in progress" },
  ];

  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">

          <div className="grid grid-cols-2 gap-5">
            {facts.map((f) => (
              <div key={f.label} className="p-6 rounded-2xl border"
                style={{ borderColor: "var(--border)", background: "var(--off-white)" }}>
                <p className="text-4xl font-bold mb-1"
                  style={{ fontFamily: "Syne, sans-serif", color: "var(--teal-light)" }}>
                  {f.value}
                </p>
                <p className="text-sm text-gray-500">{f.label}</p>
              </div>
            ))}
          </div>

          <div>
            <p className="text-xs font-semibold tracking-widest uppercase mb-3"
              style={{ color: "var(--teal-light)", letterSpacing: "0.12em" }}>
              About me
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold mb-5 leading-snug"
              style={{ fontFamily: "Syne, sans-serif", color: "var(--navy)" }}>
              Where systems thinking meets building
            </h2>
            <p className="leading-relaxed mb-4" style={{ color: "var(--text-muted)", textAlign: "justify" }}>
              I&apos;m a Systems Technologist and Bioengineer. Having multiple academic tracks gives me practical context, allowing me to understand both the data and the domain it comes from.
            </p>
            <p className="leading-relaxed mb-4" style={{ color: "var(--text-muted)", textAlign: "justify" }}>
              My work combines web development, AI integration, and automation. I&apos;ve
              built full-stack platforms, trained ML models for real applications, designed
              n8n workflows that connect systems across organizations, and worked with LLMs
              and agents in production contexts. I&apos;m particularly interested in agentic AI
              and prompt engineering as a layer on top of everything else.
            </p>
            <p className="leading-relaxed" style={{ color: "var(--text-muted)", textAlign: "justify" }}>
              I write documentation, I keep things reproducible, and I learn new tools
              quickly when a project calls for it. I also qualified for the ICPC national
              final in 2025 — three years in a row.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}