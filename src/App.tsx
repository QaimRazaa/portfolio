import { Toaster } from "sonner";
import { About } from "./components/About";
import { AmbientBackground } from "./components/AmbientBackground";
import { Contact } from "./components/Contact";
import { Experience } from "./components/Experience";
import { Footer } from "./components/Footer";
import { Hero } from "./components/Hero";
import { Navbar } from "./components/Navbar";
import { Projects } from "./components/Projects";
import { Skills } from "./components/Skills";
import { ScrollRope } from "./components/effects/ScrollRope";
import { useTheme } from "./hooks/use-theme";
import { ThemeProvider } from "./theme/ThemeProvider";

function AppShell() {
  const { theme } = useTheme();

  return (
    <div className="relative min-h-screen bg-transparent">
      <AmbientBackground />
      <ScrollRope />
      <Navbar />
      <main className="pl-7 sm:pl-0">
        <Hero />
        <About />
        <Projects />
        <Experience />
        <Skills />
        <Contact />
      </main>
      <Footer />
      <Toaster theme={theme} position="top-center" />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AppShell />
    </ThemeProvider>
  );
}
