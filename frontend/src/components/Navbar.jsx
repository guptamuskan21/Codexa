
import { Code2, ArrowUpRight, Menu, X } from "lucide-react";
import { useState } from "react";
import CodexaLogo from "./CodexaLogo";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { name: "Home", href: "#home" },
    { name: "Features", href: "#features" },
    { name: "How It Works", href: "#how-it-works" },
    { name: "About", href: "#about" },
  ];

  return (
    <header className="navbar">
      <div className="navbar-container">

        <a href="#home" className="navbar-logo">
          <CodexaLogo />
        </a>

        <nav className={`navbar-links ${menuOpen ? "active" : ""}`}>
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMenuOpen(false)}
            >
              {link.name}
            </a>
          ))}
        </nav>

        <div className="navbar-actions">
          <a
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
            className="github-link"
            aria-label="GitHub"
          >
            <Code2 size={19} />
          </a>

          <a href="#translator" className="navbar-cta">
            Try Codexa <ArrowUpRight size={17} />
          </a>
        </div>

        <button
          className="mobile-menu"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

      </div>
    </header>
  );
}
