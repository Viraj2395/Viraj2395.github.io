import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Education from "@/components/Education";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <section>
        <Hero />
        <About />
        <Projects />
        <Experience />
        <Education />
      </section>
      <Footer />
    </>
  );
}
