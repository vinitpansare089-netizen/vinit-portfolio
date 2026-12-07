import { useState } from "react";
import "./Engineering.css";

const pipeline = [
  {
    id: "01",
    title: "User Interface",
    technology: "React + Vite",
    description:
      "The user submits a real-life dilemma through the React interface. The frontend sends the question to the backend through an HTTP POST request.",
    input: "User question",
    output: "JSON request",
  },
  {
    id: "02",
    title: "API Layer",
    technology: "FastAPI + Pydantic",
    description:
      "FastAPI receives the request, validates the question using Pydantic and invokes the KrishnaAI response service.",
    input: "JSON request",
    output: "Validated question",
  },
  {
    id: "03",
    title: "Embedding Layer",
    technology: "Sentence Transformers",
    description:
      "The all-MiniLM-L6-v2 embedding model converts the question into a 384-dimensional numerical vector representing its semantic meaning.",
    input: "Validated question",
    output: "384-dimensional vector",
  },
  {
    id: "04",
    title: "Retrieval Engine",
    technology: "FAISS",
    description:
      "FAISS searches the precomputed knowledge index and retrieves semantically similar documents. Distance-based filtering removes weak matches before generation.",
    input: "Query vector",
    output: "Relevant knowledge documents",
  },
  {
    id: "05",
    title: "Context & Prompt",
    technology: "LangChain + LCEL",
    description:
      "Retrieved knowledge is combined with the original question and system instructions. If no relevant documents remain, the pipeline returns a fallback response without calling the LLM.",
    input: "Question + retrieved documents",
    output: "Context-grounded prompt",
  },
  {
    id: "06",
    title: "Generation Layer",
    technology: "Groq + GPT-OSS-20B",
    description:
      "The language model processes the retrieved context and generates structured guidance according to the defined output schema.",
    input: "Context-grounded prompt",
    output: "Structured LLM response",
  },
  {
    id: "07",
    title: "Response Layer",
    technology: "Structured Output + JSON",
    description:
      "The application processes the structured response, validates referenced source identifiers and returns the final guidance with source attribution.",
    input: "Structured LLM response",
    output: "Guidance + sources",
  },
];

function Architecture() {
  const [activeStep, setActiveStep] = useState(0);

  const selected = pipeline[activeStep];

  return (
    <section
      id="architecture"
      className="engineering-architecture"
    >

      <div className="section-heading">

        <p className="eyebrow">UNDER THE HOOD</p>

        <h2>Beyond the interface.</h2>

        <p>
          Explore the architecture behind KrishnaAI and how
          a user question becomes a context-grounded AI response.
        </p>

      </div>

      <div className="architecture-layout">

        <div className="architecture-pipeline">

          {pipeline.map((step, index) => (
            <div
              className="pipeline-item"
              key={step.id}
            >

              <button
                type="button"
                className={`pipeline-node ${
                  activeStep === index
                    ? "pipeline-active"
                    : ""
                }`}
                onClick={() => setActiveStep(index)}
                aria-pressed={activeStep === index}
              >

                <span className="pipeline-number">
                  {step.id}
                </span>

                <div className="pipeline-content">

                  <h3>{step.title}</h3>

                  <p>{step.technology}</p>

                </div>

                <span className="pipeline-arrow">
                  &rarr;
                </span>

              </button>

              {index < pipeline.length - 1 && (
                <div className="pipeline-connector" />
              )}

            </div>
          ))}

        </div>

        <article className="architecture-detail">

          <p className="eyebrow">
            PIPELINE STAGE / {selected.id}
          </p>

          <h3>{selected.title}</h3>

          <span className="architecture-technology">
            {selected.technology}
          </span>

          <p className="architecture-description">
            {selected.description}
          </p>

          <div className="architecture-io">

            <div>
              <span>INPUT</span>
              <p>{selected.input}</p>
            </div>

            <div>
              <span>OUTPUT</span>
              <p>{selected.output}</p>
            </div>

          </div>

          <div className="architecture-navigation">

            <button
              type="button"
              disabled={activeStep === 0}
              onClick={() =>
                setActiveStep((previous) => previous - 1)
              }
            >
              &larr; Previous
            </button>

            <span>
              {activeStep + 1} / {pipeline.length}
            </span>

            <button
              type="button"
              disabled={
                activeStep === pipeline.length - 1
              }
              onClick={() =>
                setActiveStep((previous) => previous + 1)
              }
            >
              Next &rarr;
            </button>

          </div>

        </article>

      </div>

      <div className="architecture-footer">

        <span>
          PaapPunyaAI v2 / RAG Architecture
        </span>

        <a
          href="https://github.com/vinitpansare089-netizen/PaapPunyaAI_v2"
          target="_blank"
          rel="noopener noreferrer"
        >
          Explore Source Code &#8599;
        </a>

      </div>

    </section>
  );
  
}

export default Architecture;