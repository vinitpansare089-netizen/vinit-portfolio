const skills = {
  "Generative AI": [
    "LangChain",
    "LLM Integration",
    "RAG",
    "Prompt Engineering",
    "LCEL",
    "Structured Output",
    "Groq",
    "Ollama",
  ],

  "NLP & Retrieval Engineering": [
    "Semantic Search",
    "Vector Embeddings",
    "FAISS",
    "Sentence Transformers",
    "Retrieval Optimization",
    "Metadata Filtering",
    "TF-IDF",
    "Hugging Face",
  ],

  "Machine Learning": [
    "Scikit-learn",
    "XGBoost",
    "Logistic Regression",
    "Random Forest",
    "Model Evaluation",
    "Pandas",
    "NumPy",
  ],

  "Deep Learning": [
    "PyTorch",
    "Neural Networks",
    "CNN",
    "Transformers (Fundamentals)",
  ],

  "Backend & Databases": [
    "FastAPI",
    "REST APIs",
    "Pydantic",
    "MongoDB",
  ],

  "Programming Languages": [
    "Python",
    "Java",
    "JavaScript",
  ],

  "Development & Deployment": [
    "Git",
    "GitHub",
    "Docker",
    "Render",
    "Vercel",
    "React",
    "Vite",
  ],

  "Currently Learning": [
    "LangGraph",
    "Agentic AI",
    "Advanced RAG",
    "RAG Evaluation",
  ],
};

function Skills() {
  return (
    <section id="skills" className="skills-section">
      <div className="skills-container">

        <div className="section-heading">
          <p className="eyebrow">TECHNICAL SKILLS</p>

          <h2>
            My AI engineering toolkit.
          </h2>

          <p>
            Technologies and engineering concepts I use to build
            intelligent, context-aware AI applications, machine
            learning systems and end-to-end backend solutions.
          </p>
        </div>

        <div className="skills-grid">
          {Object.entries(skills).map(([category, items]) => (
            <div className="skill-group" key={category}>

              <h3>{category}</h3>

              <div className="skill-items">
                {items.map((skill) => (
                  <span key={skill}>
                    {skill}
                  </span>
                ))}
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Skills;
