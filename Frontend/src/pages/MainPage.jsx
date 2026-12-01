import Navbar from "../components/Navbar.jsx";
import Hero from "../components/Hero.jsx";
import Projects from "../components/Projects.jsx";
import About from "../components/About.jsx";
import Contact from "../components/Contact.jsx";
import Footer from "../components/Footer.jsx";
export default function MainPage() {
  return <div className="min-h-screen bg-neutral-50 font-sans text-neutral-900 transition-colors dark:bg-[#090909] dark:text-neutral-100">
    <a className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:rounded focus:bg-white focus:p-3 focus:text-black" href="#main">Skip to content</a>
    <Navbar />
    <main id="main"><Hero /><Projects /><About /><Contact /></main>
    <Footer />
  </div>;
}
