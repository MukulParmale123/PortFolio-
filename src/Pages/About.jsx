
import React from "react";

const About = () => {
  const technologies = [
    { name: "HTML5", icon: "🌐" },
    { name: "CSS3", icon: "🎨" },
    { name: "JavaScript", icon: "⚡" },
    { name: "React.js", icon: "⚛️" },
    { name: "Tailwind CSS", icon: "💨" },
    { name: "Node.js", icon: "🟢" },
    { name: "Express.js", icon: "🚀" },
    { name: "MongoDB", icon: "🍃" },
    { name: "Git & GitHub", icon: "🐙" },
  ];

  return (
    <section
      id="about"
      className="relative overflow-hidden bg-gradient-to-br from-purple-100 via-white to-indigo-100 py-24 px-6"
    >
      {/* Background Decorations */}
      <div className="absolute -top-20 -left-20 w-72 h-72 bg-purple-300/30 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-indigo-300/30 rounded-full blur-3xl"></div>

      <div className="relative max-w-7xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-16">
          <span className="inline-block px-6 py-2 rounded-full bg-purple-200 text-purple-700 font-semibold mb-4">
            &lt;/&gt; About Me
          </span>

          <h2 className="text-4xl md:text-6xl font-extrabold text-gray-900">
            About{" "}
            <span className="text-purple-600">Me</span>
          </h2>

          <p className="text-gray-500 mt-5 text-lg max-w-2xl mx-auto">
            Get to know more about my journey, skills,
            passion, and goals in web development.
          </p>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">

          {/* Profile Image */}
          <div className="flex justify-center">
            <div className="relative">

              <div className="absolute inset-0 bg-purple-500 rounded-[40px] rotate-6"></div>

              <div className="relative w-72 h-80 md:w-96 md:h-[440px] overflow-hidden rounded-[40px] border-8 border-white shadow-2xl bg-purple-200">

                <img
                  src="/Profile.png.png"
                  alt="Mukul Parmale"
                  className="w-full h-full object-cover"
                />

              </div>

              {/* Profile Badge */}
              <div className="absolute -bottom-7 -right-5 md:-right-10 bg-white shadow-xl rounded-2xl px-5 py-4 border border-purple-100">
                <h3 className="text-xl font-bold text-gray-900">
                  Mukul Parmale
                </h3>
                <p className="text-purple-600 font-medium">
                  Frontend Developer
                </p>
              </div>

            </div>
          </div>

          {/* About Description */}
          <div>

            <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
              Hello! I'm{" "}
              <span className="text-purple-600">
                Mukul Parmale
              </span>
            </h3>

            <p className="text-gray-600 leading-8 text-base md:text-lg mb-5">
              I am a passionate and dedicated Frontend Developer
              who loves creating beautiful, responsive, and
              user-friendly websites. I enjoy transforming creative
              ideas into modern digital experiences using the latest
              web technologies.
            </p>

            <p className="text-gray-600 leading-8 text-base md:text-lg mb-5">
              As a fresher in the web development industry, I have
              completed 10+ hands-on practice projects and developed
              a strong foundation in HTML, CSS, JavaScript, and
              React.js. Through these projects, I have gained
              practical experience in building responsive layouts,
              interactive components, and dynamic web applications.
            </p>

            <p className="text-gray-600 leading-8 text-base md:text-lg mb-8">
              Currently, I am expanding my knowledge of backend
              development with Node.js, Express.js, and MongoDB.
              I continuously explore new tools, practice coding,
              and improve my problem-solving skills. My goal is
              to become a professional Full Stack Developer and
              contribute to innovative real-world projects.
            </p>

            {/* Technologies */}
            <h3 className="text-xl font-bold text-gray-900 mb-5">
              Technologies I'm Learning
            </h3>

            <div className="flex flex-wrap gap-3 mb-9">
              {technologies.map((tech, index) => (
                <span
                  key={index}
                  className="flex items-center gap-2 px-4 py-3 rounded-full bg-white border border-purple-200 text-gray-700 font-semibold shadow-sm hover:bg-purple-600 hover:text-white hover:-translate-y-1 transition-all duration-300 cursor-default"
                >
                  <span>{tech.icon}</span>
                  {tech.name}
                </span>
              ))}
            </div>

            {/* Contact Button */}
            <a
              href="#contact"
              className="inline-flex items-center gap-3 bg-purple-600 text-white px-8 py-4 rounded-full font-bold shadow-lg shadow-purple-300 hover:bg-purple-800 hover:scale-105 transition-all duration-300"
            >
              Let's Contact
              <span className="text-xl">→</span>
            </a>

          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
