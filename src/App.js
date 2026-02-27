
import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Sun, Moon, ArrowUp } from "lucide-react";

export default function Portfolio() {
  const [darkMode, setDarkMode] = useState(false);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowTop(window.scrollY > 300);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className={darkMode ? "dark" : ""}>
      <div className="min-h-screen transition-all duration-500
        bg-gradient-to-br from-[#f8faf7] via-[#eef5ec] to-[#e2efe5]
        text-[#2f3e2f]
        dark:bg-gradient-to-br dark:from-[#0f1a12] dark:via-[#122219] dark:to-[#1b2f22]
        dark:text-[#e6f2e6]">

        {/* Navbar */}
        <nav className="flex justify-between items-center px-8 py-6 sticky top-0
          bg-white/70 dark:bg-black/40 backdrop-blur-md shadow-sm z-50">
          
          <h1 className="text-2xl font-bold">Heerali G.</h1>

          <div className="flex items-center gap-6">
            <a href="#about" className="hover:text-[#6b8e23] dark:hover:text-green-400">About</a>
            <a href="#projects" className="hover:text-[#6b8e23] dark:hover:text-green-400">Projects</a>
            <a href="#skills" className="hover:text-[#6b8e23] dark:hover:text-green-400">Skills</a>
            <a href="#contact" className="hover:text-[#6b8e23] dark:hover:text-green-400">Contact</a>

            {/* Dark Mode Toggle */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-full bg-[#6b8e23] dark:bg-green-700 text-white"
            >
              {darkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>
          </div>
        </nav>

        {/* Hero Section */}
<section
  className="relative flex flex-col items-center justify-center text-center min-h-screen px-6 overflow-hidden
  bg-gradient-to-br from-[#f8faf7] via-[#eef5ec] to-[#e2efe5]
  dark:from-[#0f1a12] dark:via-[#122219] dark:to-[#1b2f22]"
>

  {/* Background Glow */}
  <div className="absolute w-[500px] h-[500px] 
    bg-[#6b8e23]/20 dark:bg-green-500/20 
    rounded-full blur-3xl -z-10 top-20">
  </div>

  {/* Main Heading */}
  <motion.h1
    initial={{ opacity: 0, y: -40 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8 }}
    className="text-5xl md:text-7xl font-extrabold leading-tight"
  >
    Hi, I'm{" "}
    <span
      className="bg-gradient-to-r from-[#6b8e23] to-[#4f6d1f]
      dark:from-green-400 dark:to-green-600
      bg-clip-text text-transparent"
    >
      Heerali G.
    </span>
  </motion.h1>

  {/* Sub Heading */}
  <motion.p
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: 0.3, duration: 0.8 }}
    className="mt-6 text-xl md:text-2xl max-w-2xl
    text-[#2f3e2f] dark:text-[#d8f3dc]"
  >
    AI Enthusiast • Full Stack Developer • UI/UX Designer
  </motion.p>

  {/* Description */}
  <motion.p
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ delay: 0.6, duration: 0.8 }}
    className="mt-4 text-lg max-w-xl
    text-[#3e4e3e] dark:text-[#cfe9cf]"
  >
    I build intelligent systems and elegant web applications that solve
    real-world problems through innovation and creativity.
  </motion.p>

  {/* Buttons */}
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ delay: 0.9, duration: 0.8 }}
    className="mt-10 flex gap-6 flex-wrap justify-center"
  >
    <a
      href="#projects"
      className="px-8 py-3
      bg-[#6b8e23] hover:bg-[#5a7a1c]
      dark:bg-green-600 dark:hover:bg-green-700
      text-white rounded-2xl shadow-md
      transition transform hover:scale-105"
    >
      View My Work
    </a>

    <a
      href="/Heerali_G.pdf"
      target="_blank"
      rel="noopener noreferrer"
      className="px-8 py-3 border-2
      border-[#6b8e23] text-[#6b8e23]
      dark:border-green-400 dark:text-green-400
      hover:bg-[#6b8e23] hover:text-white
      dark:hover:bg-green-600 dark:hover:text-white
      rounded-2xl transition transform hover:scale-105"
    >
      Download Resume
    </a>
  </motion.div>
</section>



{/* About */}
<section
  id="about"
  className="px-8 py-24
  bg-gradient-to-b from-[#f8faf7] to-[#e6efe8]
  dark:from-[#0f1a12] dark:to-[#1b2f22]"
>
  <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">

    {/* Left Content */}
    <div>
      <h3
        className="text-4xl font-bold mb-6
        bg-gradient-to-r from-[#6b8e23] to-[#4f6d1f]
        dark:from-green-400 dark:to-green-600
        bg-clip-text text-transparent"
      >
        About Me
      </h3>

      <p className="text-lg leading-relaxed mb-6
      text-[#2f3e2f] dark:text-[#d8f3dc]">
        Hello! I'm Heerali G., a passionate developer focused on AI,
        Machine Learning, and elegant UI/UX design.
      </p>

      <p className="text-lg leading-relaxed mb-6
      text-[#3e4e3e] dark:text-[#cfe9cf]">
        From intelligent disease detection systems to responsive
        full-stack applications, I enjoy building meaningful
        digital experiences.
      </p>

      <div className="flex flex-wrap gap-4 mt-8">
        <span className="px-4 py-2 bg-[#6b8e23] dark:bg-green-600 text-white rounded-full">
          AI Enthusiast
        </span>
        <span className="px-4 py-2 bg-[#6b8e23] dark:bg-green-600 text-white rounded-full">
          Full Stack Developer
        </span>
        <span className="px-4 py-2 bg-[#6b8e23] dark:bg-green-600 text-white rounded-full">
          Creative Thinker
        </span>
      </div>
    </div>

    {/* Right Card */}
    <div className="p-8 bg-white dark:bg-[#1f2d22]
    rounded-3xl shadow-md">
      <h4 className="text-2xl font-semibold mb-6
      text-[#6b8e23] dark:text-green-400">
        Quick Facts
      </h4>

      <ul className="space-y-4">
        <li>🎓 Computer Science Student</li>
        <li>🤖 Passionate about AI & ML</li>
        <li>💻 React • Java • Python</li>
        <li>🌍 Focused on real-world impact</li>
      </ul>
    </div>

  </div>
</section>



{/* Resume */}
<section
  id="resume"
  className="px-8 py-24 text-center
  bg-gradient-to-b from-[#f8faf7] to-[#e6efe8]
  dark:from-[#0f1a12] dark:to-[#1b2f22]"
>
  <h3
    className="text-4xl font-bold mb-6
    bg-gradient-to-r from-[#6b8e23] to-[#4f6d1f]
    dark:from-green-400 dark:to-green-600
    bg-clip-text text-transparent"
  >
    My Resume
  </h3>

  <p className="text-lg mb-10 max-w-2xl mx-auto
  text-[#3e4e3e] dark:text-[#cfe9cf]">
    Here’s an overview of my academic journey and technical experience.
  </p>

  <div className="flex justify-center gap-6 flex-wrap">

    <a
      href="/Heerali_G.pdf"
      target="_blank"
      rel="noopener noreferrer"
      className="px-8 py-3
      bg-[#6b8e23] hover:bg-[#5a7a1c]
      dark:bg-green-600 dark:hover:bg-green-700
      text-white rounded-2xl shadow-md transition"
    >
      View Resume
    </a>

    <a
      href="/Heerali_G.pdf"
      download
      className="px-8 py-3 border-2
      border-[#6b8e23] text-[#6b8e23]
      dark:border-green-400 dark:text-green-400
      hover:bg-[#6b8e23] hover:text-white
      dark:hover:bg-green-600 dark:hover:text-white
      rounded-2xl transition"
    >
      Download PDF
    </a>

  </div>
</section>

{/* Projects */}
<section
  id="projects"
  className="px-8 py-24 
  bg-gradient-to-b from-[#f8faf7] to-[#e6efe8] 
  dark:from-[#0f1a12] dark:to-[#1b2f22]"
>
  <h3 className="text-4xl font-bold text-center mb-16
    bg-gradient-to-r from-[#6b8e23] to-[#4f6d1f]
    dark:from-green-400 dark:to-green-600
    bg-clip-text text-transparent">
    Projects
  </h3>

  <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
    {[
      {
        title: "AI-Based Early Detection of Zoonotic Diseases",
        desc: "AI-based system for early detection of zoonotic diseases using ML models.",
        tech: "Python • TensorFlow • Flask",
        link: "https://github.com/Heerali-G/AI-Based-Early-Detection-of-Zoonotic-Diseases.git"
      },
      {
        title: "Full-Stack AI Resume Builder",
        desc: "MERN stack app with secure authentication and dynamic PDF generation.",
        tech: "React • Node • MongoDB",
        link: "#"
      },
      {
        title: "SkillUp React Application",
        desc: "Interactive learning platform with gamified modules.",
        tech: "React • Tailwind • JS",
        link: "https://github.com/Heerali-G/SkillUp-Your-Programming-React-Web-Application.git"
      }
    ].map((project, index) => (
      <motion.div
        whileHover={{ scale: 1.05 }}
        key={index}
        className="p-6 bg-white dark:bg-[#1f2d22]
        rounded-2xl shadow-md hover:shadow-lg transition"
      >
        <h4 className="text-xl font-semibold mb-3">
          {project.title}
        </h4>

        <p className="mb-3 text-[#2f3e2f] dark:text-[#cfe9cf]">
          {project.desc}
        </p>

        <p className="text-sm text-[#6b8e23] dark:text-green-400 mb-4">
          {project.tech}
        </p>

        <a
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#6b8e23] dark:text-green-400 hover:underline"
        >
          View Project →
        </a>
      </motion.div>
    ))}
  </div>
</section>

{/* UI/UX Case Study */}
<section
  className="px-8 py-24
  bg-gradient-to-b from-[#f8faf7] to-[#e6efe8]
  dark:from-[#0f1a12] dark:to-[#1b2f22]"
>
  <h3 className="text-4xl font-bold text-center mb-12
    bg-gradient-to-r from-[#6b8e23] to-[#4f6d1f]
    dark:from-green-400 dark:to-green-600
    bg-clip-text text-transparent">
    UI/UX Case Study
  </h3>

  <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">

    <div>
      <h4 className="text-2xl font-semibold mb-4">
        Heavenly Bites – Bakery App
      </h4>

      <p className="mb-4 text-[#2f3e2f] dark:text-[#cfe9cf]">
        Complete bakery mobile app designed in Figma including login,
        product listing, cart, payment, and confirmation flow.
      </p>

      <ul className="space-y-2 text-[#6b8e23] dark:text-green-400 mb-6">
        <li>✔ High-fidelity prototype</li>
        <li>✔ Clean user flow</li>
        <li>✔ Dark theme aesthetic</li>
        <li>✔ Complete purchase journey</li>
      </ul>

      <a
        href="YOUR_FIGMA_LINK"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-block px-6 py-3
        bg-[#6b8e23] hover:bg-[#5a7a1c]
        dark:bg-green-600 dark:hover:bg-green-700
        text-white rounded-xl transition"
      >
        View Prototype →
      </a>
    </div>

    <div>
      <img
        src="/bakery-ui.png"
        alt="Bakery App UI"
        className="rounded-2xl shadow-lg"
      />
    </div>

  </div>
</section>


{/* Skills */}
<section
  id="skills"
  className="px-8 py-24 
  bg-gradient-to-b from-[#f8faf7] to-[#eef5ec] 
  dark:from-[#0f1a12] dark:to-[#1b2f22]"
>
  <h3 className="text-4xl font-bold text-center mb-16
    bg-gradient-to-r from-[#6b8e23] to-[#4f6d1f]
    dark:from-green-400 dark:to-green-600
    bg-clip-text text-transparent">
    My Expertise
  </h3>

  <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto">

    {[
      {
        title: "Programming",
        items: ["Python", "Java", "JavaScript"]
      },
      {
        title: "Web & Design",
        items: ["React", "Tailwind CSS", "UI/UX Design", "Figma"]
      },
      {
        title: "Database & Tools",
        items: ["MySQL", "Git & Version Control"]
      },
      {
        title: "Professional Strengths",
        items: ["Problem Solving", "Creative Thinking"]
      }
    ].map((section, index) => (
      <div
        key={index}
        className="p-8 bg-white dark:bg-[#1f2d22]
        rounded-3xl shadow-md hover:shadow-lg transition"
      >
        <h4 className="text-xl font-semibold mb-6
          text-[#6b8e23] dark:text-green-400">
          {section.title}
        </h4>

        <ul className="space-y-3">
          {section.items.map((item, i) => (
            <li key={i} className="hover:text-[#6b8e23] dark:hover:text-green-400 transition">
              {item}
            </li>
          ))}
        </ul>
      </div>
    ))}

  </div>
</section>



        {/* Contact */}
        <section
          id="contact"
          className="px-8 py-24 
          bg-gradient-to-b from-[#f8faf7] to-[#e6efe8] 
          dark:from-[#0f1a12] dark:to-[#1b2f22]"
        >
          <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16">

            {/* Left Side */}
            <div>
              <h3 className="text-4xl font-bold mb-6
                bg-gradient-to-r from-[#6b8e23] to-[#4f6d1f]
                dark:from-green-400 dark:to-green-600
                bg-clip-text text-transparent">
                Let's Connect
              </h3>

              <p className="text-lg mb-8 text-[#2f3e2f] dark:text-[#d8f3dc]">
                I'm always open to discussing new opportunities, collaborations,
                or innovative ideas. Feel free to reach out!
              </p>

              <div className="space-y-4 text-lg">
                <p>📧 <span className="font-medium">heerajain0404@gmail.com</span></p>
                <p>📱 <span className="font-medium">+91 8792007234</span></p>
              </div>

              {/* Social Links */}
              <div className="flex gap-6 mt-8">
                <a
                  href="https://github.com/Heerali-G"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2 bg-[#6b8e23] dark:bg-green-600 text-white rounded-xl hover:opacity-90 transition"
                >
                  GitHub
                </a>

                <a
                  href="https://www.linkedin.com/in/heerali-g-9712562b3"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2 border-2 border-[#6b8e23] 
                  text-[#6b8e23] 
                  dark:border-green-400 dark:text-green-400
                  hover:bg-[#6b8e23] hover:text-white
                  dark:hover:bg-green-600 dark:hover:text-white
                  rounded-xl transition"
                >
                  LinkedIn
                </a>
              </div>
            </div>

            {/* Right Side - Form */}
            <div className="bg-white dark:bg-[#1f2d22] p-8 rounded-3xl shadow-xl">
              <form className="space-y-6">

                <input
                  type="text"
                  placeholder="Your Name"
                  className="w-full p-3 rounded-xl border border-[#c8d5c0]
                  dark:border-[#2e4a35]
                  bg-white dark:bg-[#16241a]
                  focus:outline-none focus:ring-2 focus:ring-[#6b8e23]
                  dark:focus:ring-green-500"
                />

                <input
                  type="email"
                  placeholder="Your Email"
                  className="w-full p-3 rounded-xl border border-[#c8d5c0]
                  dark:border-[#2e4a35]
                  bg-white dark:bg-[#16241a]
                  focus:outline-none focus:ring-2 focus:ring-[#6b8e23]
                  dark:focus:ring-green-500"
                />

                <textarea
                  rows="4"
                  placeholder="Your Message"
                  className="w-full p-3 rounded-xl border border-[#c8d5c0]
                  dark:border-[#2e4a35]
                  bg-white dark:bg-[#16241a]
                  focus:outline-none focus:ring-2 focus:ring-[#6b8e23]
                  dark:focus:ring-green-500"
                ></textarea>

                <button
                  type="submit"
                  className="w-full py-3 bg-[#6b8e23] hover:bg-[#5a7a1c]
                  dark:bg-green-600 dark:hover:bg-green-700
                  text-white rounded-xl shadow-md transition transform hover:scale-105"
                >
                  Send Message
                </button>

              </form>
            </div>

          </div>
        </section>

        {/* Footer */}
        <footer className="text-center py-6 border-t border-[#d4e0d4] dark:border-[#1f2d22]">
          © {new Date().getFullYear()} Heerali G.
        </footer>

        {/* Scroll To Top */}
        {showTop && (
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="fixed bottom-6 right-6 p-3
            bg-[#6b8e23] dark:bg-green-600
            text-white rounded-full shadow-lg transition"
          >
            <ArrowUp size={18} />
          </button>
        )}
      </div>
    </div>
  );
}
