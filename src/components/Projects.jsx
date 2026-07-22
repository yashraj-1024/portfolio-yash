import { motion } from "framer-motion";
import "../styles/Projects.css";

function Projects() {

  const projects = [

    {
      title: "Airbnb Clone",
      description:
        "MERN Stack based property booking application with authentication and database.",
      tech: "React | Node.js | Express | MongoDB",
      github: "https://github.com/yashraj-1024",
      demo: "#",
    },

    {
      title: "Zoom Clone",
      description:
        "Video conferencing application with modern UI and real-time communication.",
      tech: "React | WebRTC | Socket.io",
      github: "https://github.com/yashraj-1024",
      demo: "#",
    },

    {
      title: "Zerodha Clone",
      description:
        "Trading platform UI clone with responsive design.",
      tech: "React | JavaScript | CSS",
      github: "https://github.com/yashraj-1024",
      demo: "#",
    },

    {
      title: "Admin Dashboard",
      description:
        "Interactive dashboard with charts, API integration and user management.",
      tech: "React | REST API | Charts",
      github: "https://github.com/yashraj-1024",
      demo: "#",
    }

  ];

  return (

    <section className="projects" id="projects">

      <motion.h2
        initial={{ opacity: 0, y: -50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        My <span>Projects</span>
      </motion.h2>

      <div className="projects-container">

        {projects.map((project, index) => (

          <motion.div
            key={index}
            className="project-card"
            initial={{ opacity: 0, y: 80 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.6,
              delay: index * 0.2,
            }}
            whileHover={{
              scale: 1.03,
              y: -10,
            }}
          >

            <div className="project-content">

              <h3>{project.title}</h3>

              <p>{project.description}</p>

              <h4>{project.tech}</h4>

              <div className="project-buttons">

                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub
                </a>

                <a
                  href={project.demo}
                  target="_blank"
                  rel="noreferrer"
                >
                  Live Demo
                </a>

              </div>

            </div>

          </motion.div>

        ))}

      </div>

    </section>

  );

}

export default Projects;