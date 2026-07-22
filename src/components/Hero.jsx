import { motion } from "framer-motion";
import { Typewriter } from "react-simple-typewriter";
import "../styles/Hero.css";

function Hero() {
  return (
    <section className="hero" id="home">

      {/* Background Animation */}
      <div className="circle one"></div>
      <div className="circle two"></div>

      {/* Left Content */}

      <motion.div
        className="hero-content"
        initial={{ opacity: 0, x: -100 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{
          duration: 1,
          ease: "easeOut",
        }}
      >
        <h1>
          Hi, I'm <span className="gradient-text">Yashraj Pal</span> 👋
        </h1>

        {/* Typewriter */}

        <motion.h2
          className="typing-text"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{
            delay: 0.5,
            duration: 1,
          }}
        >
          <Typewriter
            words={[
              "Frontend Developer",
              "React.js Developer",
              "MERN Stack Developer",
              "JavaScript Developer",
              "UI Developer",
            ]}
            loop={0}
            cursor
            cursorStyle="|"
            typeSpeed={80}
            deleteSpeed={50}
            delaySpeed={1800}
          />
        </motion.h2>

        <p>
          I build modern, responsive and interactive web applications
          using React.js, JavaScript and MERN Stack.
        </p>

        <div className="hero-buttons">

          <a href="/Yashraj_Resume.pdf" download>
            <button>Download Resume</button>
          </a>

          <a href="#contact">
            <button className="contact-btn">
              Contact Me
            </button>
          </a>

        </div>

      </motion.div>

      {/* Right Card */}

      <motion.div
        className="developer-card"
        initial={{
          opacity: 0,
          scale: 0.5,
        }}
        animate={{
          opacity: 1,
          scale: 1,
          y: [0, -20, 0],
        }}
        transition={{
          opacity: {
            duration: 1,
          },
          scale: {
            duration: 1,
          },
          y: {
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut",
          },
        }}
      >

        <h2>&lt; Developer /&gt;</h2>

        <p>⚛️ React.js</p>

        <p>💛 JavaScript</p>

        <p>🟢 Node.js</p>

        <p>🍃 MongoDB</p>

      </motion.div>

    </section>
  );
}

export default Hero;