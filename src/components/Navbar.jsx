import { useEffect, useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import "../styles/Navbar.css";

function Navbar() {

  const [active, setActive] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {

    const sections = document.querySelectorAll("section");

    const handleScroll = () => {

      let current = "home";

      sections.forEach((section) => {

        const sectionTop = section.offsetTop - 120;
        const sectionHeight = section.clientHeight;

        if (
          window.scrollY >= sectionTop &&
          window.scrollY < sectionTop + sectionHeight
        ) {
          current = section.getAttribute("id");
        }

      });

      setActive(current);

    };

    window.addEventListener("scroll", handleScroll);

    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);

  }, []);

  const links = [
    "home",
    "about",
    "skills",
    "projects",
    "certifications",
    "contact",
  ];

  return (
    <nav className="navbar">

      <a href="#home" className="logo">
        Yashraj <span>Dev.</span>
      </a>

      <ul className={menuOpen ? "nav-links open" : "nav-links"}>

        {links.map((item) => (

          <li key={item}>

            <a
              href={`#${item}`}
              className={active === item ? "active" : ""}
              onClick={() => setMenuOpen(false)}
            >
              {item.charAt(0).toUpperCase() + item.slice(1)}
            </a>

          </li>

        ))}

      </ul>

      <div
        className="menu-btn"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {menuOpen ? <FaTimes /> : <FaBars />}
      </div>

    </nav>
  );

}

export default Navbar;