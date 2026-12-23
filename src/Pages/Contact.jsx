
import React, { useState } from "react";
import {
  Mail, User, MessageSquare, Send,
  Download,  CheckCircle
} from "lucide-react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [verified, setVerified] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!verified) {
      alert("Please verify that you are human!");
      return;
    }

    console.log("Contact Form:", formData);
    setSubmitted(true);

    setFormData({
      name: "",
      email: "",
      message: "",
    });

    setVerified(false);
  };

  return (
    <section
      id="contact"
      className="min-h-screen bg-[#0b1120] text-white px-6 py-24"
    >
      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-16">
          <span className="text-cyan-400 font-semibold tracking-widest uppercase">
            Get In Touch
          </span>

          <h2 className="text-4xl md:text-5xl font-bold mt-4">
            Let's Work <span className="text-cyan-400">Together</span>
          </h2>

          <p className="text-gray-400 mt-5 max-w-xl mx-auto">
            Have a project in mind or looking for a developer?
            Feel free to contact me. I'd love to hear from you!
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-start">

          {/* Left Content */}
          <div className="space-y-8">

            <div>
              <h3 className="text-3xl font-bold mb-4">
                Let's build something amazing!
              </h3>

              <p className="text-gray-400 leading-7">
                I am a frontend developer passionate about creating
                modern, responsive and user-friendly websites.
                I am always interested in learning new technologies
                and working on exciting projects.
              </p>
            </div>

            {/* Email */}
            <div className="flex items-center gap-4 bg-slate-800/70 p-5 rounded-xl border border-slate-700 hover:border-cyan-400 transition duration-300">
              <Mail className="text-cyan-400" size={28} />
              <div>
                <p className="text-gray-400 text-sm">Email Me</p>
                <a
                  href="mailto:your-email@gmail.com"
                  className="hover:text-cyan-400 transition"
                >
                  mukulparmale16@gmail.com
                </a>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex gap-4">
              <a
                href="https://github.com/your-username"
                target="_blank"
                rel="noreferrer"
                className="p-4 bg-slate-800 rounded-xl hover:bg-cyan-500 hover:text-black hover:-translate-y-1 transition duration-300"
              >
                {/* <Github size={24} /> */}
              </a>

              <a
                href="https://linkedin.com/in/your-profile"
                target="_blank"
                rel="noreferrer"
                className="p-4 bg-slate-800 rounded-xl hover:bg-cyan-500 hover:text-black hover:-translate-y-1 transition duration-300"
              >
                {/* <Linkedin size={24} /> */}
              </a>
            </div>

            {/* Resume */}
            <div className="bg-gradient-to-r from-cyan-500/20 to-blue-600/20 border border-cyan-500/30 p-6 rounded-2xl">
              <h3 className="text-xl font-bold mb-2">
                Want to know more about me?
              </h3>

              <p className="text-gray-400 text-sm mb-5">
                Download my resume to explore my skills,
                projects and experience.
              </p>

              <a
                href="/My_resume.pdf"
                download
                className="inline-flex items-center gap-2 bg-cyan-500 text-black font-semibold px-6 py-3 rounded-lg hover:bg-cyan-300 hover:scale-105 transition duration-300"
              >
                <Download size={19} />
                Download Resume
              </a>
            </div>

          </div>

          {/* Contact Form */}
          <div className="bg-slate-800/70 border border-slate-700 p-7 md:p-9 rounded-2xl shadow-2xl">

            <h3 className="text-2xl font-bold mb-7">
              Send Me a Message
            </h3>

            {submitted && (
              <p className="text-green-400 mb-5 flex items-center gap-2">
                <CheckCircle size={20} />
                Form validated successfully!
              </p>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">

              {/* Name */}
              <div>
                <label className="block mb-2 text-gray-300">
                  Your Name
                </label>

                <div className="flex items-center bg-slate-900 border border-slate-700 rounded-lg px-4 focus-within:border-cyan-400 transition">
                  <User className="text-gray-400" size={20} />

                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    required
                    className="w-full bg-transparent p-4 outline-none text-white"
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label className="block mb-2 text-gray-300">
                  Your Email
                </label>

                <div className="flex items-center bg-slate-900 border border-slate-700 rounded-lg px-4 focus-within:border-cyan-400 transition">
                  <Mail className="text-gray-400" size={20} />

                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    required
                    className="w-full bg-transparent p-4 outline-none text-white"
                  />
                </div>
              </div>

              {/* Message */}
              <div>
                <label className="block mb-2 text-gray-300">
                  Your Message
                </label>

                <div className="bg-slate-900 border border-slate-700 rounded-lg px-4 focus-within:border-cyan-400 transition">
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows="5"
                    placeholder="Write your message..."
                    required
                    className="w-full bg-transparent py-4 outline-none resize-none text-white"
                  />
                </div>
              </div>

              {/* Human Verification */}
              <div className="bg-slate-900 border border-slate-700 rounded-lg p-4 flex items-center justify-between gap-3">
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={verified}
                    onChange={(e) => setVerified(e.target.checked)}
                    className="w-5 h-5 accent-cyan-400 cursor-pointer"
                  />

                  <span className="text-gray-300 text-sm">
                    I'm not a robot
                  </span>
                </label>

                <span className="text-cyan-400 text-xs">
                  Human Verification
                </span>
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="w-full flex justify-center items-center gap-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold py-4 rounded-lg hover:scale-[1.02] hover:shadow-lg hover:shadow-cyan-500/30 transition duration-300"
              >
                Send Message
                <Send size={19} />
              </button>

            </form>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
