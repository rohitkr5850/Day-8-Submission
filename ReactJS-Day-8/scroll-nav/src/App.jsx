import { useEffect, useRef, useState } from "react";

export default function App() {
  const aboutRef = useRef(null);
  const servicesRef = useRef(null);
  const portfolioRef = useRef(null);
  const contactRef = useRef(null);

  const [active, setActive] = useState("About");

  const sections = [
    { name: "About", ref: aboutRef },
    { name: "Services", ref: servicesRef },
    { name: "Portfolio", ref: portfolioRef },
    { name: "Contact", ref: contactRef }
  ];

  const scrollToSection = (ref) => {
    ref.current.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    const handleScroll = () => {
      sections.forEach(({ name, ref }) => {
        const top = ref.current.getBoundingClientRect().top;
        if (top >= 0 && top < 150) {
          setActive(name);
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <nav className="navbar">
        {sections.map(({ name, ref }) => (
          <button
            key={name}
            className={active === name ? "active" : ""}
            onClick={() => scrollToSection(ref)}
          >
            {name}
          </button>
        ))}
      </nav>

      <section ref={aboutRef} className="section">About Section</section>
      <section ref={servicesRef} className="section">Services Section</section>
      <section ref={portfolioRef} className="section">Portfolio Section</section>
      <section ref={contactRef} className="section">Contact Section</section>
    </>
  );
}
