import Home from "./pages/Home";
import About from "./pages/About";
import Education from "./pages/Education";
import Experience from "./pages/Experience";
import Projects from "./pages/Projects";
import Skills from "./pages/Skills";
import Achievements from "./pages/Achievements";
import Contact from "./pages/Contact";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Background from "./components/Background/MatrixRain";

function App() {
  return (
    <div className="min-h-screen bg-white dark:bg-primary text-slate-800 dark:text-slate-100 transition-colors duration-300">
      <Background />
      <div className="relative z-10">
        <Navbar />
        <main className="space-y-24 py-12 px-4 sm:px-8 md:px-16 pt-20 md:pt-24">
          <Home />
          <About />
          <Education />
          <Experience />
          <Projects />
          <Skills />
          <Achievements />
          <Contact />
        </main>
        <Footer />
      </div>
    </div>
  );
}

export default App;