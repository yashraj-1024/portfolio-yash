import { motion } from "framer-motion";
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaHeart,
  FaArrowUp,
} from "react-icons/fa";

import "../styles/Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-wave"></div>

      <motion.div
        className="footer-content"
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
      >
        <h2>
          Yashraj <span>Pal</span>
        </h2>

        <p>Frontend Developer • React Developer • MERN Stack Developer</p>

        <div className="footer-social">
          <a
            href="https://github.com/yashraj-1024"
            target="_blank"
            rel="noreferrer"
          >
            <FaGithub />
          </a>

          <a
            href="https://www.linkedin.com/in/yashraj-pal-88097929a"
            target="_blank"
            rel="noreferrer"
          >
            <FaLinkedin />
          </a>

          <a
            href="mailto:yashrajpal562@gmail.com?subject=Frontend%20Developer%20Opportunity&body=Hello%20Yashraj,%0A%0AI%20would%20like%20to%20discuss%20a%20Frontend%20Developer%20opportunity."
            target="_blank"
            rel="noreferrer"
          >
            <FaEnvelope />
          </a>
        </div>

        <motion.a
          href="#home"
          className="scroll-top"
          whileHover={{
            scale: 1.2,
            rotate: 360,
          }}
          transition={{ duration: 0.5 }}
        >
          <FaArrowUp />
        </motion.a>

        <p className="copyright">
          © {new Date().getFullYear()} Yashraj Pal
          <br />
          Made with <FaHeart className="heart" /> using React.js
        </p>
      </motion.div>
    </footer>
  );
}

export default Footer;
