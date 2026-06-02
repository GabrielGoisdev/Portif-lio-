"use client";

import { Hero } from "@/components/sections/hero";
import { Projects } from "@/components/sections/projects";
import { Skills } from "@/components/sections/skills";
import { Experience } from "@/components/sections/experience";
import { Contact } from "@/components/sections/contact";
import { Footer } from "@/components/sections/footer";
import { StaggerContainer, StaggerItem } from "@/components/animations/fade-in";

export default function Home() {
  return (
    <>
      <main className="min-h-screen px-4 py-16 md:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <StaggerContainer
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-auto"
            staggerDelay={0.12}
          >
            <StaggerItem className="col-span-full lg:col-span-2">
              <Hero />
            </StaggerItem>

            <StaggerItem className="col-span-full lg:col-span-1">
              <Skills />
            </StaggerItem>

            <StaggerItem className="col-span-full">
              <Projects />
            </StaggerItem>

            <StaggerItem className="col-span-full lg:col-span-2">
              <Experience />
            </StaggerItem>

            <StaggerItem className="col-span-full lg:col-span-1">
              <Contact />
            </StaggerItem>
          </StaggerContainer>
        </div>
      </main>
      <Footer />
    </>
  );
}
