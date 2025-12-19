import { Helmet } from "react-helmet-async";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import About from "./components/About";
import Experience from "./components/Experience";
import Skills from "./components/Skills";

export default function App() {
  return (
    <>
      <Helmet>
        <title>Piyush Dawkhare</title>
        <meta name="description" content="My Portfolio Website" />
      </Helmet>

      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experience/>
      
      <Contact />
      <Footer />
    </>
  );
}
