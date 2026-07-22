import { motion } from "framer-motion";
import { FaExternalLinkAlt } from "react-icons/fa";
import "../styles/Certifications.css";

function Certifications() {

  const certificates = [
    {
      title: "MERN Stack Certificate",
      issuer: "Apna College",
      year: "2025",
      image: "/certificates/mern-stack.png",
    },
    {
      title: "Java + DSA Certificate",
      issuer: "Apna College",
      year: "2025",
      image: "/certificates/java-dsa.png",
    },
    {
      title: "TCS CodeVita Season 13",
      issuer: "Tata Consultancy Services",
      year: "2026",
      image: "/certificates/tcs-codevita.png",
    },
  ];

  return (
    <section className="certifications" id="certifications">

      <motion.h2
        initial={{ opacity: 0, y: -50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        My <span>Certifications</span>
      </motion.h2>

      <div className="certificate-container">

        {certificates.map((item, index) => (

          <motion.div
            key={index}
            className="certificate-card"
            initial={{ opacity: 0, y: 80 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.2 }}
            whileHover={{
              scale: 1.03,
              y: -10,
            }}
          >

            <div className="certificate-image-box">

              <img
                src={item.image}
                alt={item.title}
                className="certificate-image"
              />

              <div className="certificate-overlay">
                <FaExternalLinkAlt />
                <span>Open Certificate</span>
              </div>

            </div>

            <div className="certificate-content">

              <h3>{item.title}</h3>

              <p>{item.issuer}</p>

              <span>{item.year}</span>

              <a
                href={item.image}
                target="_blank"
                rel="noreferrer"
              >
                <button className="view-btn">
                  View Certificate
                </button>
              </a>

            </div>

          </motion.div>

        ))}

      </div>

    </section>
  );
}

export default Certifications;