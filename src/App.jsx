import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";

import Education from "@/components/Education";
import Contact from "@/components/Contact";
export default function App() {
  return (
    <>
      <Header />
      <main><Hero /><Projects /><Skills /><Education /><Contact /></main>
      <footer className="py-10 text-center text-sm">Built with React, Vite and Tailwind CSS.</footer>
    </>
  );
}
