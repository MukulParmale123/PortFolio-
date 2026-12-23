import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import {
    ArrowRight,
    Menu,
    X,
    Code2,
} from "lucide-react";


function Home() {
    const [menuopen, SetMenuOpen] = useState(false);

    const navigation = [
        { name: "Home", path: '/' },
        { name: "About", path: "/about" },
        { name: "Skills", path: "/skills" },
        { name: "Projects", path: "/projects" },
        { name: "Contact", path: "/contact" },
    ];

    return (
        <div>
            <main className="min-h-screen bg-[#0B1120] text-white">

                {/* Navbar */}
                <header className="sticky top-0 z-50 border border-white/10 bg-[#0B1120]/90 backdrop-blur-xl">

                    <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-12">

                        {/* LOGO */}

                        <Link to='/' className="group flex flex-col">
                            <span className="text-2xl font-extrabold tracking-tight bg-gradient-to-r from-purple-200 to-indigo-400 bg-clip text-transparent sm:text-3xl">
                                Mukul Parmale
                            </span>

                            <span className="text-[10px] tracking-[3px] text-gray-500 ">
                                FRONTED DEVELOPER
                            </span>
                        </Link>

                        {/* Deskytop Navigation */}
                        <div className="hidden items-center gap-8 md:flex">

                            {navigation.map((item) => (
                                <NavLink
                                    key={item.path}
                                    to={item.path}
                                    className={({ isActive }) => `relative text-sm font-medium trasition duration-400 hover:text-purple-400 ${isActive ? "text-purple-400" : "text-gray-300"
                                        }`
                                    }
                                >
                                    {item.name}
                                </NavLink>
                            ))}

                        </div>

                        {/* Contact Button */}

                        <Link to='/contact' className="hidden items-center gap-2 rounded-full bg-gradient-to-r from-purple-600 to-indigo-600 px-6 py-3 text-sm font-semibold shadow-lg shadow-purple-900/30 transition hover:translate-y-1 hover:shadow-purple-500/30 md:flex">
                            Let's Talk
                            <ArrowRight size={17} />
                        </Link>

                        {/* Mobile Menu Button */}

                        <button
                            onClick={() => SetMenuOpen(!menuopen)}
                            className="rounded-lg border border-white/10 p-2 text-white transition hover:bg-white/10 md:hidden" aria-label="Toogle navigation" aria-expanded={menuopen}
                        >
                            {menuopen ? <X size={24} /> : <Menu size={24} />}


                        </button>
                    </nav>

                    {/* Mobile Navigation */}

                    {menuopen & (
                        <div className="border-t border-white/10 bg-[#111827] px-6 py-5 md:hidden">

                            <div className="flex flex-col gap-5">
                                {navigation.map((item) => (
                                    <NavLink
                                        key={item.path}
                                        to={item.path}
                                        onClick={() => SetMenuOpen(false)}
                                        className={({ isActive }) => isActive ? "font-semibold text-purple-400" : "text-gray-300 hover:text-purple-400"}
                                    >
                                        {item.name}
                                    </NavLink>
                                ))}
                            </div>
                        </div>
                    )}

                </header>

                {/* Hero Section */}

                <section className="relative overflow-hidden">
                    <div className="pointer-events-none absolute -left-40 top-20
          h-80 w-80 rounded-full bg-purple-600/10 blur-[120px]" />

                    <div className="pointer-events-none absolute -right-40 bottom-0
          h-96 w-96 rounded-full bg-indigo-600/10 blur-[120px]" />

                    <div className="relative mx-auto grid min-h-[calc(100vh-85px)]
          max-w-7xl items-center gap-16 px-6 py-20
          md:grid-cols-2 lg:px-12">

                        {/* Left Content */}
                        <div className="order-2 md:order-1">

                            {/* Availability */}
                            <div className="mb-7 inline-flex items-center gap-3
              rounded-full border border-green-400/20
              bg-green-400/5 px-5 py-3">

                                <span className="h-2.5 w-2.5 animate-pulse
                rounded-full bg-green-400" />

                                <span className="text-sm font-medium text-green-300">
                                    Available for opportunities
                                </span>

                            </div>

                            {/* Intro */}
                            <p className="mb-4 text-lg font-medium text-purple-400">
                                Hello, I'm
                            </p>

                            {/* Name */}
                            <h1 className="text-5xl font-extrabold leading-tight
              tracking-tight text-white sm:text-6xl lg:text-7xl">

                                Mukul

                                <span className="block bg-gradient-to-r
                from-purple-400 via-fuchsia-400 to-indigo-400
                bg-clip-text text-transparent">
                                    Parmale.
                                </span>

                            </h1>

                            {/* Profession */}
                            <h2 className="mt-5 flex flex-wrap items-center gap-3
              text-2xl font-semibold text-gray-200 sm:text-3xl">

                                <Code2 className="text-purple-400" size={29} />

                                Frontend Developer

                            </h2>

                            {/* Description */}
                            <p className="mt-7 max-w-xl text-base leading-8
              text-gray-400 sm:text-lg">

                                I'm a passionate Frontend Developer who loves
                                transforming creative ideas into modern digital
                                experiences. I build responsive, interactive and
                                user-friendly websites using HTML, CSS, JavaScript
                                and React.js.

                                <span className="mt-3 block">
                                    Currently improving my skills in React,
                                    Tailwind CSS and modern web development while
                                    exploring new technologies and building real-world
                                    projects.
                                </span>

                            </p>

                            {/* Action Buttons */}
                            <div className="mt-10 flex flex-wrap gap-5">

                                <Link
                                    to="/projects"
                                    className="group flex items-center gap-3 rounded-xl
                  bg-gradient-to-r from-purple-600 to-indigo-600
                  px-8 py-4 text-base font-bold text-white
                  shadow-xl shadow-purple-900/30
                  transition duration-300 hover:-translate-y-1
                  hover:shadow-purple-500/30"
                                >
                                    View My Projects

                                    <ArrowRight
                                        size={20}
                                        className="transition group-hover:translate-x-1"
                                    />

                                </Link>

                                <Link
                                    to="/contact"
                                    className="flex items-center gap-3 rounded-xl
                  border border-purple-400/40 bg-white/5
                  px-8 py-4 text-base font-semibold text-white
                  transition duration-300 hover:-translate-y-1
                  hover:border-purple-400 hover:bg-purple-500/10"
                                >
                                    Hire Me

                                    <ArrowRight size={19} />

                                </Link>

                            </div>

                            {/* Social Links */}
                            <div className="mt-12 flex items-center gap-6">

                                <span className="text-sm text-gray-500">
                                    Follow me:
                                </span>

                                <a
                                    href="https://github.com/"
                                    target="_blank"
                                    rel="noreferrer"
                                    aria-label="GitHub"
                                    className="text-gray-400 transition hover:scale-125
                  hover:text-purple-400"
                                >
                                    {/* <Github size={23} /> */}
                                </a>

                                <a
                                    href="https://linkedin.com/"
                                    target="_blank"
                                    rel="noreferrer"
                                    aria-label="LinkedIn"
                                    className="text-gray-400 transition hover:scale-125
                  hover:text-purple-400"
                                >
                                    {/* <Linkedin size={23} /> */}
                                </a>

                                <a
                                    href="mailto:your-email@example.com"
                                    aria-label="Email"
                                    className="text-gray-400 transition hover:scale-125
                  hover:text-purple-400"
                                >
                                    {/* <Mail size={23} /> */}
                                </a>

                            </div>

                        </div>

                        {/* Right Profile Image */}
                        <div className="order-1 flex justify-center md:order-2">

                            <div className="relative">

                                {/* Gradient Background */}
                                <div className="absolute -inset-5 rounded-full
                bg-gradient-to-tr from-purple-600 via-fuchsia-500
                to-indigo-500 opacity-30 blur-2xl" />

                                {/* Profile Image Border */}
                                <div className="relative h-[300px] w-[300px]
                overflow-hidden rounded-full border-[5px]
                border-purple-500 bg-[#1E293B]
                shadow-2xl shadow-purple-900/30
                sm:h-[370px] sm:w-[370px]">

                                    <img
                                        src="/Profile.png.png"
                                        alt="Mukul Parmale - Frontend Developer"
                                        className="h-full w-full object-cover object-center"
                                    />

                                </div>

                                {/* Floating Developer Badge */}
                                <div className="absolute -bottom-5 -left-10
                flex items-center gap-3 rounded-2xl
                border border-white/10 bg-[#1E293B]
                px-5 py-4 shadow-xl">

                                    <div className="rounded-xl bg-purple-500/20 p-3">
                                        <Code2 className="text-purple-400" size={24} />
                                    </div>

                                    <div>
                                        <p className="text-sm font-bold text-white">
                                            React Developer
                                        </p>
                                        <p className="text-xs text-gray-400">
                                            Building the web
                                        </p>
                                    </div>

                                </div>

                            </div>

                        </div>

                    </div>

                </section>

                {/* Bottom Skills Preview */}
                <section className="border-t border-white/10 bg-[#111827]/70">

                    <div className="mx-auto flex max-w-7xl flex-wrap
          items-center justify-center gap-5 px-6 py-10
          text-sm text-gray-400 sm:gap-12">

                        <span className="font-semibold text-gray-300">
                            TECHNOLOGIES I USE
                        </span>

                        <span>HTML5</span>
                        <span>CSS3</span>
                        <span>JavaScript</span>
                        <span className="text-purple-400">React.js</span>
                        <span>Tailwind CSS</span>
                        <span>Node.js</span>

                    </div>

                </section>

                {/* Footer */}
                <footer className="py-6 text-center text-sm text-gray-500">
                    © 2026 Mukul Parmale. All Rights Reserved.
                </footer>


            </main>
        </div>
    )
}

export default Home