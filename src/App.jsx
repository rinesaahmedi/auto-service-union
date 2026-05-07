import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import BackgroundEffects from "./components/effects/BackgroundEffects";
import Navbar from "./components/layout/Navbar";
import AboutTeam from "./components/sections/AboutTeam";
import Hero from "./components/sections/Hero";
import Loader from "./components/sections/Loader";
import Services from "./components/sections/Services";
import WhyChooseUs from "./components/sections/WhyChooseUs";
import { pageTransition } from "./lib/motion";

export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 2300);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <>
      <Loader visible={loading} />
      {!loading && (
        <motion.div
          className="app-shell"
          variants={pageTransition}
          initial="initial"
          animate="animate"
        >
          <BackgroundEffects />
          <Navbar />
          <main>
            <Hero />
            <Services />
            <AboutTeam />
            <WhyChooseUs />
          </main>
        </motion.div>
      )}
    </>
  );
}
