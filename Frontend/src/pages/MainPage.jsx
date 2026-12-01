import Navbar from "../components/Navbar.jsx";
import Hero from "../components/Hero.jsx";
import Projects from "../components/Projects.jsx";
import About from "../components/About.jsx";
import Contact from "../components/Contact.jsx";
import Footer from "../components/Footer.jsx";

export default function MainPage() {
  return (
    <div className="min-h-screen bg-page font-sans text-primary transition-colors duration-300">
      <a
        className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:rounded focus:bg-surface focus:p-3 focus:text-primary"
        href="#main"
      >
        Skip to content
      </a>

      <Navbar />

      <main id="main">
        <Hero />
        <Projects />
        <About />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
