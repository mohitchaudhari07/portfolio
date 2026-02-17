import React from "react";
import DarkVeil from "./components/ui/DarkVeil";
import NavBar from "./components/general/NavBar";
import Hero from "./components/general/Hero";
import About from "./components/general/About";
import Skills from "./components/general/Skills";
import Projects from "./components/general/Projects";
import Contact from "./components/general/Contact";

function App() {
  return (
    <div className="overflow-x-clip">
      <div
        style={{
          width: "100%",
          height: "1920px",
          backgroundColor: "black",
          position: "relative",
        }}
      >
        <DarkVeil
          className="absolute inset-0 -z-20"
          hueShift={-10}
          noiseIntensity={0}
          scanlineIntensity={0.05}
          speed={1}
          scanlineFrequency={0}
          warpAmount={0}
          resolutionScale={1.25}
        />
        <NavBar />
        <section>
          <Hero />
        </section>

        

        <div>
          <Skills />
        </div>
        <div>
          <Projects />
        </div>
        <Contact />
      </div>
      <About />
      
    </div>
  );
}

export default App;
