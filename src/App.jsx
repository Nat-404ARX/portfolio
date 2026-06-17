import HirePage from "./pages/HirePage.jsx";

const LINKS = {
  github:   "https://github.com/Nat-404ARX",
  linkedin: "https://www.linkedin.com/in/nathan-vilquin-078855268/",
  email:    "mailto:vilquin.nt@gmail.com",
  cv:       "/cv/cv.pdf",
};

function Navbar() {
  return (
    <header className="portfolio-navbar">
      <div className="portfolio-nav-inner">
        <span className="portfolio-nav-name">Nathan Vilquin</span>
        <nav className="portfolio-nav-links">
          <a href={LINKS.github}   target="_blank" rel="noreferrer">GitHub</a>
          <a href={LINKS.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          <a href={LINKS.email}>Contact</a>
          <a href={LINKS.cv} download className="btn portfolio-nav-cv">CV</a>
        </nav>
      </div>
    </header>
  );
}

export default function App() {
  return (
    <>
      <Navbar />
      <HirePage />
    </>
  );
}
