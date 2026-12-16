import { useState } from "react";
import { Menu, X } from "lucide-react";

const links = ["Home", "About", "Skills", "Projects", "Achievements", "Contact"];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const navigate = (id) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
    setOpen(false);
  };

  return (
    <header className="site-header">
      <nav className="nav-shell" aria-label="Main navigation">
        <a className="brand" href="#home" onClick={() => setOpen(false)}>CI<span>.</span></a>
        <div className={`nav-links ${open ? "is-open" : ""}`}>
          {links.map((link) => (
            <button key={link} onClick={() => navigate(link)}>{link}</button>
          ))}
        </div>
        <button className="menu-toggle" aria-label="Toggle navigation" onClick={() => setOpen(!open)}>
          {open ? <X size={21} /> : <Menu size={21} />}
        </button>
      </nav>
    </header>
  );
}
