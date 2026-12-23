
import React, { useState } from "react";
import {
  ExternalLink,
  X,
  Code2,
  ArrowUpRight,
  FolderGit2
} from "lucide-react";

const projects = [
  {
    id: 1,
    title: "Basic Blog Website",
    category: "HTML & CSS",
    description:
      "A responsive blog website where users can explore articles, read blog posts and discover different topics.",
    technologies: ["HTML5", "CSS3", "Flexbox", "Media Queries"],
    features: [
      "Responsive website layout",
      "Blog cards and article sections",
      "Navigation menu",
      "Modern typography and styling"
    ],
    icon: "📝",
    color: "from-blue-500 to-indigo-600",
    github: "#",
    live: "#"
  },
  {
    id: 2,
    title: "News Article Website",
    category: "HTML & CSS",
    description:
      "A modern news website interface for displaying news articles, categories and trending stories.",
    technologies: ["HTML5", "CSS3", "Grid", "Flexbox"],
    features: [
      "News article cards",
      "Category sections",
      "Responsive design",
      "Trending news layout"
    ],
    icon: "📰",
    color: "from-orange-500 to-red-500",
    github: "#",
    live: "#"
  },
  {
    id: 3,
    title: "E-commerce Website",
    category: "HTML & CSS",
    description:
      "An online shopping website design with product sections, shopping categories and product information.",
    technologies: ["HTML5", "CSS3", "JavaScript"],
    features: [
      "Product listing",
      "Product information",
      "Shopping interface",
      "Responsive layout"
    ],
    icon: "🛍️",
    color: "from-pink-500 to-purple-600",
    github: "#",
    live: "#"
  },
  {
    id: 4,
    title: "Calculator App",
    category: "JavaScript",
    description:
      "A functional calculator application that performs basic mathematical operations.",
    technologies: ["HTML", "CSS", "JavaScript"],
    features: [
      "Addition and subtraction",
      "Multiplication and division",
      "Clear and delete operations",
      "Interactive buttons"
    ],
    icon: "🧮",
    color: "from-yellow-500 to-orange-500",
    github: "#",
    live: "#"
  },
  {
    id: 5,
    title: "Todo List App",
    category: "JavaScript",
    description:
      "A task management application to create, edit, delete and manage daily activities.",
    technologies: ["HTML", "CSS", "JavaScript", "DOM"],
    features: [
      "Add new tasks",
      "Delete tasks",
      "Edit tasks",
      "Mark tasks completed"
    ],
    icon: "✅",
    color: "from-green-500 to-teal-500",
    github: "#",
    live: "#"
  },
  {
    id: 6,
    title: "Currency Changer App",
    category: "JavaScript",
    description:
      "A currency conversion application that helps users convert one currency into another.",
    technologies: ["HTML", "CSS", "JavaScript", "API"],
    features: [
      "Currency selection",
      "Currency conversion",
      "API integration",
      "Dynamic exchange rates"
    ],
    icon: "💱",
    color: "from-cyan-500 to-blue-600",
    github: "#",
    live: "#"
  },
  {
    id: 7,
    title: "My Portfolio",
    category: "React",
    description:
      "A personal portfolio website to showcase my skills, learning journey, projects and contact information.",
    technologies: ["React JS", "Tailwind CSS", "Lucide React"],
    features: [
      "About me section",
      "Skills and projects",
      "Responsive navbar",
      "Contact section"
    ],
    icon: "💻",
    color: "from-violet-500 to-indigo-600",
    github: "#",
    live: "#"
  },
  {
    id: 8,
    title: "Todo List with Local Storage",
    category: "React",
    description:
      "A React task manager that saves tasks in browser Local Storage so tasks remain available after refreshing.",
    technologies: ["React JS", "Tailwind CSS", "Local Storage"],
    features: [
      "Add and remove tasks",
      "Edit existing tasks",
      "Complete tasks",
      "Persistent browser storage"
    ],
    icon: "📋",
    color: "from-emerald-500 to-green-600",
    github: "#",
    live: "#"
  },
  {
    id: 9,
    title: "Weather App",
    category: "React",
    description:
      "A weather application that displays current weather information using a weather API.",
    technologies: ["React JS", "Tailwind CSS", "Weather API"],
    features: [
      "Search cities",
      "Display temperature",
      "Weather conditions",
      "API data integration"
    ],
    icon: "🌤️",
    color: "from-sky-500 to-blue-600",
    github: "#",
    live: "#"
  },
  {
    id: 10,
    title: "E-commerce Project",
    category: "React",
    description:
      "A complete shopping application interface with products, user registration, cart management and checkout flow.",
    technologies: ["React JS", "Tailwind CSS", "Express JS", "Node JS"],
    features: [
      "User registration",
      "Product listing",
      "Shopping cart",
      "Checkout and payment interface"
    ],
    icon: "🛒",
    color: "from-rose-500 to-pink-600",
    github: "#",
    live: "#"
  },
  {
    id: 11,
    title: "Movie Browsing App",
    category: "React",
    description:
      "A movie browsing application where users can explore movies, view movie information and discover trailers.",
    technologies: ["React JS", "Tailwind CSS", "API"],
    features: [
      "Browse movies",
      "Movie details",
      "Search movies",
      "Movie trailers"
    ],
    icon: "🎬",
    color: "from-fuchsia-500 to-purple-600",
    github: "#",
    live: "#"
  }
];

const categories = [
  "All Projects",
  "HTML & CSS",
  "JavaScript",
  "React"
];

function Projects() {
  const [activeCategory, setActiveCategory] =
    useState("All Projects");

  const [selectedProject, setSelectedProject] =
    useState(null);

  const filteredProjects =
    activeCategory === "All Projects"
      ? projects
      : projects.filter(
          (project) => project.category === activeCategory
        );

  return (
    <section
      id="projects"
      className="min-h-screen bg-slate-950 px-5 py-20 text-white md:px-12 lg:px-20"
    >
      <div className="mx-auto max-w-7xl">

        {/* Heading */}
        <div className="mb-12 text-center">
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-indigo-400/30 bg-indigo-500/10 px-4 py-2 text-sm text-indigo-300">
            <FolderGit2 size={17} />
            My Portfolio Work
          </span>

          <h2 className="text-4xl font-bold md:text-5xl">
            My Creative{" "}
            <span className="bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent">
              Projects
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-slate-400">
            Explore my frontend development journey,
            projects and practical experience with
            modern web technologies.
          </p>
        </div>

        {/* Category buttons */}
        <div className="mb-12 flex flex-wrap justify-center gap-3">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`rounded-full border px-5 py-3 text-sm font-medium transition duration-300 ${
                activeCategory === category
                  ? "border-indigo-500 bg-indigo-600 text-white shadow-lg shadow-indigo-500/20"
                  : "border-slate-700 bg-slate-900 text-slate-300 hover:border-indigo-400 hover:text-white"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Project cards */}
        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">

          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="group overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 transition duration-300 hover:-translate-y-2 hover:border-indigo-500/60 hover:shadow-xl hover:shadow-indigo-500/10"
            >
              {/* Project cover */}
              <div
                className={`flex h-48 items-center justify-center bg-gradient-to-br ${project.color}`}
              >
                <span className="text-7xl transition duration-300 group-hover:scale-110">
                  {project.icon}
                </span>
              </div>

              {/* Card content */}
              <div className="p-6">

                <div className="mb-3 flex items-center justify-between">
                  <span className="rounded-full bg-indigo-500/10 px-3 py-1 text-xs text-indigo-300">
                    {project.category}
                  </span>

                  <Code2
                    size={19}
                    className="text-slate-400"
                  />
                </div>

                <h3 className="mb-3 text-xl font-bold">
                  {project.title}
                </h3>

                <p className="mb-5 line-clamp-3 text-sm leading-6 text-slate-400">
                  {project.description}
                </p>

                <div className="mb-6 flex flex-wrap gap-2">
                  {project.technologies.slice(0, 3).map(
                    (tech) => (
                      <span
                        key={tech}
                        className="rounded-md bg-slate-800 px-2 py-1 text-xs text-slate-300"
                      >
                        {tech}
                      </span>
                    )
                  )}
                </div>

                <button
                  onClick={() => setSelectedProject(project)}
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-indigo-600 py-3 font-semibold transition hover:bg-indigo-500"
                >
                  View Details
                  <ArrowUpRight size={18} />
                </button>

              </div>
            </div>
          ))}

        </div>

        {/* Project details modal */}
        {selectedProject && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
            onClick={() => setSelectedProject(null)}
          >
            <div
              className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-700 bg-slate-900 p-7"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute right-5 top-5 rounded-lg bg-slate-800 p-2 hover:bg-red-500"
                aria-label="Close project details"
              >
                <X size={20} />
              </button>

              <div className="mb-5 text-6xl">
                {selectedProject.icon}
              </div>

              <span className="rounded-full bg-indigo-500/10 px-3 py-1 text-xs text-indigo-300">
                {selectedProject.category}
              </span>

              <h2 className="mb-4 mt-4 text-3xl font-bold">
                {selectedProject.title}
              </h2>

              <p className="mb-7 leading-7 text-slate-400">
                {selectedProject.description}
              </p>

              <h3 className="mb-3 text-lg font-semibold">
                Technologies Used
              </h3>

              <div className="mb-7 flex flex-wrap gap-2">
                {selectedProject.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-indigo-500/30 bg-indigo-500/10 px-3 py-2 text-sm text-indigo-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <h3 className="mb-3 text-lg font-semibold">
                Key Features
              </h3>

              <ul className="mb-8 space-y-3 text-sm text-slate-300">
                {selectedProject.features.map((feature) => (
                  <li key={feature} className="flex gap-3">
                    <span className="text-green-400">✓</span>
                    {feature}
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-3">
                <a
                  href={selectedProject.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 rounded-lg bg-slate-800 px-5 py-3 hover:bg-slate-700"
                >
                  {/* <Github size={18} /> */}
                  GitHub
                </a>

                <a
                  href={selectedProject.live}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 rounded-lg bg-indigo-600 px-5 py-3 hover:bg-indigo-500"
                >
                  <ExternalLink size={18} />
                  Live Demo
                </a>
              </div>

            </div>
          </div>
        )}

      </div>
    </section>
  );
}

export default Projects;
