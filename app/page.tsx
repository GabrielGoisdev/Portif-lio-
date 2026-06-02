"use client";

import { Hero } from "@/components/sections/hero";
import { Projects } from "@/components/sections/projects";
import { Skills } from "@/components/sections/skills";
import { Experience } from "@/components/sections/experience";
import { Contact } from "@/components/sections/contact";
import { Footer } from "@/components/sections/footer";
import { StaggerContainer, StaggerItem } from "@/components/animations/fade-in";
import { useState } from "react";
import { motion } from "framer-motion";
import { SplashLoader } from "@/components/ui/splash-loader";

export default function Home() {
  const [loading, setLoading] = useState(true);

  return (
    <>
      {/* SplashLoader manages its own AnimatePresence and exit animation internally */}
      <SplashLoader onComplete={() => setLoading(false)} />

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: loading ? 0 : 1 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      >
        <main className="min-h-screen px-4 py-16 md:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            {/* delay=0.2 gives the fade-in wrapper time to settle before cascading */}
            <StaggerContainer
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-auto"
              staggerDelay={0.15}
              delay={0.2}
              isVisible={!loading}
            >
              {/* 1. Hero – first to appear */}
              <StaggerItem className="col-span-full lg:col-span-2">
                <Hero />
              </StaggerItem>

              {/* 2. Skills – second, a beat after Hero */}
              <StaggerItem className="col-span-full lg:col-span-1">
                <Skills />
              </StaggerItem>

              {/* 3 & 4. Projects section (title + cards stagger internally) */}
              <StaggerItem className="col-span-full">
                <Projects />
              </StaggerItem>

              {/* 5. Experience */}
              <StaggerItem className="col-span-full lg:col-span-2">
                <Experience />
              </StaggerItem>

              {/* 6. Contact */}
              <StaggerItem className="col-span-full lg:col-span-1">
                <Contact />
              </StaggerItem>
            </StaggerContainer>
          </div>
        </main>
        <Footer />
      </motion.div>
    </>
  );
}

