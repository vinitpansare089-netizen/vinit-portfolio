import "./Engineering.css";

const achievements = [
  {
    value: "03",
    label: "Featured Projects",
    description: "AI, ML and full-stack engineering",
  },
  {
    value: "01",
    label: "Project Expo Winner",
    description: "Intelligent Complaint Management System",
  },
  {
    value: "3rd",
    label: "Hackathon Rank",
    description: "Smart Indore Hackathon",
  },
  {
    value: "8/8",
    label: "RAG Smoke Tests",
    description: "KrishnaAI local pipeline validation",
  },
];

function Achievements() {
  return (
    <section className="engineering-achievements">

      <div className="section-heading">
        <p className="eyebrow">ENGINEERING AT A GLANCE</p>

        <h2>Progress backed by results.</h2>

        <p>
          Turning technical knowledge into practical systems,
          measurable outcomes and real-world achievements.
        </p>
      </div>
      

      <div className="achievement-grid">

        {achievements.map((achievement) => (
          <article
            className="achievement-card"
            key={achievement.label}
          >
            <span className="achievement-value">
              {achievement.value}
            </span>

            <h3>{achievement.label}</h3>

            <p>{achievement.description}</p>

          </article>
        ))}

      </div>

    </section>
  );
}

export default Achievements;