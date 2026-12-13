import { useEffect, useState } from "react";
import ProjectCard from "./ProjectCard";

const projects = [
  {
    title: "PaapPunyaAI v2 - KrishnaAI",
    category: "GENERATIVE AI / RAG",
    description:
      "An end-to-end Generative AI application that provides context-grounded, Krishna-inspired guidance for real-life dilemmas. Built with semantic retrieval, distance-based filtering, structured LLM responses and source attribution.",

    tech: [
      "Python",
      "LangChain",
      "RAG",
      "FAISS",
      "Hugging Face",
      "Groq",
      "FastAPI",
      "React",
    ],

    highlights: [
      "25 curated knowledge documents",
      "384-dimensional vector embeddings",
      "Distance-based retrieval filtering",
      "Structured LLM output",
      "8/8 local smoke tests passed",
    ],

    github:
      "https://github.com/vinitpansare089-netizen/PaapPunyaAI_v2",

    repo: "PaapPunyaAI_v2",

    demo: null,
    demoLabel: "Watch Demo",
  },

  {
    title: "ICMS",
    category: "MACHINE LEARNING / FULL STACK",

    description:
      "An award-winning intelligent complaint management system that automatically classifies complaints, predicts priority, detects emotion, calculates urgency and supports automated complaint routing.",

    tech: [
      "Python",
      "React",
      "FastAPI",
      "MongoDB",
      "Scikit-learn",
      "TF-IDF",
    ],

    highlights: [
      "College project expo winner",
      "Smart Indore Hackathon - 3rd rank",
      "Automated complaint classification",
      "Duplicate complaint detection",
      "Administrative analytics dashboard",
    ],

    github:
      "https://github.com/vinitpansare089-netizen/ICMS-Intelligent-Complaint-Management-System",

    repo: "ICMS-Intelligent-Complaint-Management-System",

    demo: "https://smart-complaint-system-tawny.vercel.app/",
    demoLabel: "Live Demo",
  },

  {
    title: "Trinovous Regression Lab",
    category: "MACHINE LEARNING",

    description:
      "An end-to-end machine learning pipeline for predicting student performance, covering data preprocessing, model training, hyperparameter tuning, evaluation and prediction.",

    tech: [
      "Python",
      "Scikit-learn",
      "Pandas",
      "NumPy",
      "Machine Learning",
    ],

    highlights: [
      "End-to-end ML pipeline",
      "Data preprocessing",
      "Hyperparameter optimization",
      "Model performance evaluation",
    ],

    github:
      "https://github.com/vinitpansare089-netizen/Trinovous-Regression-Lab",

    repo: "Trinovous-Regression-Lab",

    demo: null,
  },
];

const GITHUB_USERNAME = "vinitpansare089-netizen";

function Projects() {
  const [githubProjects, setGithubProjects] = useState({});

  useEffect(() => {
    const controller = new AbortController();

    const fetchGithubData = async () => {
      const results = await Promise.allSettled(
        projects.map(async (project) => {
          const response = await fetch(
            `https://api.github.com/repos/${GITHUB_USERNAME}/${project.repo}`,
            { signal: controller.signal }
          );

          if (!response.ok) {
            throw new Error(
              `GitHub API error: ${response.status}`
            );
          }

          const data = await response.json();

          return {
            repo: project.repo,
            data,
          };
        })
      );

      const githubData = {};

      results.forEach((result) => {
        if (result.status === "fulfilled") {
          const { repo, data } = result.value;
          githubData[repo] = data;
        }
      });

      if (!controller.signal.aborted) {
        setGithubProjects(githubData);
      }
    };

    fetchGithubData();

    return () => controller.abort();
  }, []);

  return (
    <section id="projects" className="projects-section">

      <div className="section-heading">
        <p className="eyebrow">SELECTED WORK</p>

        <h2>Engineering ideas into reality.</h2>

        <p>
          Real-world projects across Generative AI,
          Retrieval-Augmented Generation, Machine Learning
          and full-stack AI application development.
        </p>
      </div>

      <div className="projects-grid">

        {projects.map((project, index) => {
          const githubData = githubProjects[project.repo];

          const updatedProject = {
            ...project,

            stars: githubData?.stargazers_count,
            forks: githubData?.forks_count,
            language: githubData?.language ?? null,

            github:
              githubData?.html_url || project.github,
          };

          return (
            <ProjectCard
              key={project.repo}
              project={updatedProject}
              number={index + 1}
            />
          );
        })}

      </div>

    </section>
  );
}

export default Projects;

