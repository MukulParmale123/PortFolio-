
import React, { useState } from "react";

const skills = [
    // Frontend
    {
        name: "HTML5",
        category: "Frontend",
        percentage: 90,
        color: "from-orange-500 to-orange-400",
        description: "Creating structured, semantic and accessible web pages."
    },
    {
        name: "CSS3",
        category: "Frontend",
        percentage: 85,
        color: "from-blue-500 to-cyan-400",
        description: "Designing attractive layouts, animations and responsive websites."
    },
    {
        name: "JavaScript",
        category: "Frontend",
        percentage: 75,
        color: "from-yellow-400 to-amber-500",
        description: "Developing interactive websites using modern JavaScript concepts."
    },
    {
        name: "TypeScript",
        category: "Frontend",
        percentage: 55,
        color: "from-blue-600 to-blue-400",
        description: "Learning static typing and building reliable applications."
    },
    {
        name: "Bootstrap",
        category: "Frontend",
        percentage: 80,
        color: "from-purple-600 to-purple-400",
        description: "Building responsive websites with Bootstrap components and grids."
    },
    {
        name: "React JS",
        category: "Frontend",
        percentage: 70,
        color: "from-cyan-500 to-sky-400",
        description: "Creating reusable components and dynamic user interfaces."
    },
    {
        name: "Tailwind CSS",
        category: "Frontend",
        percentage: 85,
        color: "from-teal-500 to-cyan-400",
        description: "Building modern and responsive UI designs using utility classes."
    },

    // Backend
    {
        name: "Node JS",
        category: "Backend",
        percentage: 60,
        color: "from-green-600 to-lime-400",
        description: "Learning server-side JavaScript and backend development."
    },
    {
        name: "Express JS",
        category: "Backend",
        percentage: 55,
        color: "from-gray-500 to-gray-300",
        description: "Creating REST APIs, routes and server-side applications."
    },
    {
        name: "Angular JS",
        category: "Backend",
        percentage: 40,
        color: "from-red-600 to-rose-400",
        description: "Exploring Angular concepts and component-based applications."
    },

    // Tools
    {
        name: "Git",
        category: "Tools",
        percentage: 75,
        color: "from-orange-600 to-red-400",
        description: "Managing source code and tracking project changes."
    },
    {
        name: "GitHub",
        category: "Tools",
        percentage: 80,
        color: "from-gray-600 to-gray-400",
        description: "Hosting repositories and collaborating on development projects."
    }
];

const categories = ["All Skills", "Frontend", "Backend", "Tools"];

function Skills() {
    const [activeCategory, setActiveCategory] = useState("All Skills");

    const filteredSkills =
        activeCategory === "All Skills"
            ? skills
            : skills.filter(
                (skill) => skill.category === activeCategory
            );

    const averageProgress = Math.round(
        skills.reduce((total, skill) => total + skill.percentage, 0) /
        skills.length
    );

    return (
        <section
            id="skills"
            className="relative overflow-hidden bg-slate-950 px-5 py-24 text-white md:px-12 lg:px-20"
        >
            {/* Background decoration */}
            <div className="absolute -left-32 top-20 h-72 w-72 rounded-full bg-blue-600/20 blur-[120px]" />
            <div className="absolute -right-32 bottom-10 h-72 w-72 rounded-full bg-purple-600/20 blur-[120px]" />

            <div className="relative mx-auto max-w-7xl">

                {/* Heading */}
                <div className="mb-14 text-center">
                    <span className="rounded-full border border-blue-400/30 bg-blue-500/10 px-5 py-2 text-sm font-semibold tracking-wider text-blue-400">
                        MY EXPERTISE
                    </span>

                    <h2 className="mt-6 text-4xl font-bold md:text-5xl">
                        My Technical{" "}
                        <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                            Skills
                        </span>
                    </h2>

                    <p className="mx-auto mt-5 max-w-2xl leading-7 text-slate-400">
                        Here are the technologies and tools I am learning and
                        exploring to build modern, responsive and user-friendly
                        web applications.
                    </p>
                </div>

                {/* Overall progress */}
                <div className="mb-12 grid gap-5 md:grid-cols-2">

                    <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-7">
                        <p className="text-sm text-slate-400">
                            Overall Learning Progress
                        </p>

                        <div className="mt-3 flex items-center justify-between">
                            <h3 className="text-4xl font-bold text-blue-400">
                                {averageProgress}%
                            </h3>
                            <span className="text-3xl">🚀</span>
                        </div>

                        <div className="mt-5 h-2.5 overflow-hidden rounded-full bg-slate-800">
                            <div
                                className="h-full rounded-full bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-700"
                                style={{ width: `${averageProgress}%` }}
                            />
                        </div>

                        <p className="mt-3 text-sm text-slate-400">
                            Keep learning, keep growing!
                        </p>
                    </div>

                    <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-7">
                        <p className="text-sm text-slate-400">
                            Technologies I'm Exploring
                        </p>

                        <h3 className="mt-3 text-4xl font-bold text-purple-400">
                            {skills.length}
                        </h3>

                        <p className="mt-5 text-sm text-slate-400">
                            Frontend Development, Backend Development and
                            Development Tools.
                        </p>
                    </div>
                </div>

                {/* Category buttons */}
                <div className="mb-10 flex flex-wrap justify-center gap-3">
                    {categories.map((category) => (
                        <button
                            key={category}
                            onClick={() => setActiveCategory(category)}
                            className={`rounded-full px-6 py-3 text-sm font-semibold transition-all duration-300 ${activeCategory === category
                                    ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg shadow-blue-500/20"
                                    : "border border-white/10 bg-white/5 text-slate-400 hover:border-blue-400 hover:text-white"
                                }`}
                        >
                            {category}
                        </button>
                    ))}
                </div>

                {/* Skills cards */}
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

                    {filteredSkills.map((skill) => (
                        <div
                            key={skill.name}
                            className="group rounded-2xl border border-white/10 bg-slate-900/80 p-6 transition-all duration-300 hover:-translate-y-2 hover:border-blue-400/50 hover:shadow-xl hover:shadow-blue-500/10"
                        >

                            <div className="mb-5 flex items-center justify-between">

                                <div>
                                    <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                                        {skill.category}
                                    </span>

                                    <h3 className="mt-2 text-xl font-bold text-white">
                                        {skill.name}
                                    </h3>
                                </div>

                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/5 text-lg font-bold text-blue-400">
                                    {skill.percentage}%
                                </div>
                            </div>

                            <p className="mb-6 min-h-[60px] text-sm leading-6 text-slate-400">
                                {skill.description}
                            </p>

                            {/* Percentage bar */}
                            <div className="mb-3 flex items-center justify-between">
                                <span className="text-xs font-medium text-slate-400">
                                    Learning Progress
                                </span>

                                <span className="text-xs font-bold text-blue-400">
                                    {skill.percentage}%
                                </span>
                            </div>

                            <div className="h-2 overflow-hidden rounded-full bg-slate-800">
                                <div
                                    className={`h-full rounded-full bg-gradient-to-r ${skill.color} transition-all duration-1000`}
                                    style={{ width: `${skill.percentage}%` }}
                                />
                            </div>

                        </div>
                    ))}

                </div>

                {/* Bottom button */}
                <div className="mt-16 text-center">
                    <h3 className="text-2xl font-bold">
                        Want to work together?
                    </h3>

                    <p className="mt-3 text-slate-400">
                        Let's create something amazing with technology.
                    </p>

                    <a
                        href="#contact"
                        className="mt-7 inline-block rounded-full bg-gradient-to-r from-blue-600 to-purple-600 px-8 py-4 font-semibold text-white shadow-lg shadow-blue-500/20 transition-all hover:scale-105 hover:shadow-blue-500/40"
                    >
                        Let's Connect →
                    </a>
                </div>

            </div>
        </section>
    );
}

export default Skills;
