import { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import Projects from "./pages/Projects";
import Stacks from "./pages/Stacks";
import About from "./pages/About";
import ProjectDetail from "./pages/ProjectDetail";
import ParallaxBackground from "./components/ParallaxBackground";
import Header from "./components/Header";
import Footer from "./components/Footer";
import MobileNav from "./components/MobileNav";
import ScrollToTop from "./components/ScrollToTop";

function App() {
  const [isDark, setIsDark] = useState(() => {
    const saved = localStorage.getItem("theme");
    return saved ? saved === "dark" : true;
  });

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      root.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [isDark]);

  return (
    <div className="relative isolate flex flex-col min-h-dvh bg-gray-50 text-gray-800 dark:bg-gray-800 dark:text-gray-100">
      <ScrollToTop />
      <ParallaxBackground isDark={isDark} />
      <Header isDark={isDark} onToggleTheme={() => setIsDark(!isDark)} />
      <main className="mx-auto w-full max-w-5xl p-4 flex-1">
        <Routes>
          <Route path="/" element={<Projects />} />
          <Route path="/stacks" element={<Stacks />} />
          <Route path="/sobre" element={<About />} />
          <Route path="/projetos/:slug" element={<ProjectDetail />} />
          <Route path="*" element={<Projects />} />
        </Routes>
      </main>
      <Footer />
      <MobileNav />
    </div>
  );
}

export default App;
