function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-content">
        <p className="eyebrow">GENERATIVE AI / ML ENGINEER</p>

        <h1>
          Building intelligent
          <span> AI-powered systems.</span>
        </h1>

        <p className="hero-description">
          I'm Vinit Pansare, an MCA student and aspiring Generative AI
          Engineer focused on Large Language Models, Retrieval-Augmented
          Generation and Machine Learning. I build end-to-end AI applications
          using LangChain, semantic search, vector stores and FastAPI,
          from experimentation to deployment.
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="button primary">
            View Projects
          </a>

          <a
            href="/Resume.pdf"
            target="_blank"
            rel="noreferrer"
            className="button secondary"
          >
            Resume &#8599;
          </a>

          <a
            href="https://github.com/vinitpansare089-netizen"
            target="_blank"
            rel="noreferrer"
            className="button secondary"
          >
            GitHub &#8599;
          </a>
        </div>
      </div>

      <div className="hero-card">
        <div className="terminal-top">
          <span></span>
          <span></span>
          <span></span>
        </div>

        <div className="terminal">
          <p>
            <span className="purple">vinit@ai</span>:~$ whoami
          </p>

          <p className="terminal-output">
            aspiring_genai_engineer
          </p>

          <p>
            <span className="purple">vinit@ai</span>:~$ skills
          </p>

          <p className="terminal-output">
            Python &middot; LangChain &middot; RAG &middot; FAISS
          </p>

          <p>
            <span className="purple">vinit@ai</span>:~$ current_project
          </p>

          <p className="terminal-output">
            PaapPunyaAI v2
          </p>

          <p>
            <span className="purple">vinit@ai</span>:~$ status
          </p>

          <p className="terminal-output">
            open_to_opportunities
          </p>

          <span className="cursor">_</span>
        </div>
      </div>
    </section>
  );
}

export default Hero;
