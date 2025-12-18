import React from "react";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import About from "./components/About";
import Features from "./components/Features";

const App = () => {
  return (
    <main className="relative min-h-screen w-screen overflow-x:hidden">
      <audio autoPlay loop muted={false} id="bg-music">
        <source src="/audio/audio_loop.mp3" type="audio/mp3" />
      </audio>

      <Navbar />
      <Hero />
      <About />
      <Features />
    </main>
  );
};

export default App;
