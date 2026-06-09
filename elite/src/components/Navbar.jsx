import { useState } from "react";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Projects", href: "#projects" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <nav className="navbar">
      <a href="#home" className="logo">
        Aarush
      </a>

      <button
        className="menu-btn"
        aria-label="Toggle navigation"
        onClick={() => setIsOpen(!isOpen)}
      >
        &#9776;
      </button>

      <ul className={`nav-links ${isOpen ? "open" : ""}`}>
        {links.map((link) => (
          <li key={link.name}>
            <a href={link.href} onClick={() => setIsOpen(false)}>
              {link.name}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
