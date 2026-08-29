import { useTheme } from "./hooks/useTheme";
import { RoleProvider } from "./hooks/useRole";
import SiteBackground from "./components/SiteBackground";
import CursorGlow from "./components/CursorGlow";
import ScrollProgress from "./components/ScrollProgress";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Education from "./components/Education";
import TechStack from "./components/TechStack";
import Projects from "./components/Projects";
import Certificates from "./components/Certificates";
import Links from "./components/Links";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  const { theme, toggleTheme } = useTheme();

  return (
    <RoleProvider>
      <a href="#home" className="skip-link">
        Skip to content
      </a>
      <SiteBackground />
      <CursorGlow />
      <ScrollProgress />
      <Navbar theme={theme} toggleTheme={toggleTheme} />
      <main>
        <Hero />
        <About />
        <Education />
        <TechStack />
        <Projects />
        <Certificates />
        <Links />
        <Contact />
      </main>
      <Footer />
    </RoleProvider>
  );
}
