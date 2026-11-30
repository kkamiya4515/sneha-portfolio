import { createFileRoute } from "@tanstack/react-router";
import { Credentials } from "@/components/portfolio/Credentials";
import { Navbar } from "@/components/portfolio/Navbar";
import { Opening } from "@/components/portfolio/Opening";
import { About, Contact, EducationSection, Experience, Footer, Hero, Projects, Resume, Skills, Vision } from "@/components/portfolio/Sections";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Sneha Malhotra | MBA Student & Aspiring Finance Professional" },
      { name: "description", content: "Sneha Malhotra — MBA student at Mittal School of Business, LPU, owner of Glam Nails, and aspiring finance professional." },
      { property: "og:title", content: "Sneha Malhotra | MBA Student & Aspiring Finance Professional" },
      { property: "og:description", content: "Finance · Business · Entrepreneurship" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <Opening />
      <Navbar />
      <main>
        <Hero />
        <About />
        <EducationSection />
        <Experience />
      
        <Credentials />
        <Skills />
        <Vision />
        <Resume />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
