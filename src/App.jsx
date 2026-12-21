import TopBar from "./components/TopBar";
import Hero from "./components/Hero";
import Work from "./components/Work";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-ink">
      <TopBar />
      <main>
        <Hero />
        <Work />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
