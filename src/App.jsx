import "./App.scss";
import { BrowserRouter as Router } from "react-router-dom";
import { useState, useEffect } from "react";
// import components
import Nav from "./components/Nav";
import Hero from "./components/hero";
import Skills from "./components/skills";
import About from "./components/about";
import useScrollReveal from "./hooks/useScrollReveal";
import Projects from "./components/projects";
import Services from "./components/Services";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [language, setLanguage] = useState("en");
  const direction = language === "ar" ? "rtl" : "ltr";

  // Wire up scroll-reveal for every [data-reveal] element in the whole app
  useScrollReveal();

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = direction;
    document.title =
      language === "ar"
        ? "يوسف الشناوي | معرض الأعمال"
        : "Yousseif Elshenawy Portfolio";
  }, [direction, language]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY >= 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div lang={language} dir={direction}>
      <Router>
        <Nav
          scrolled={scrolled}
          language={language}
          onToggleLanguage={() =>
            setLanguage((current) => (current === "en" ? "ar" : "en"))
          }
        />
        <Hero language={language} />
        <Skills language={language} />
        <About language={language} />
        <Projects language={language} />
        <Services language={language} />
        <Contact language={language} />
        <Footer language={language} />
      </Router>
    </div>
  );
}
