
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Translator from "./components/Translator";
import Features from "./components/Features";
import HowItWorks from "./components/HowItWorks";

import "./App.css";

function App() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <Translator />
        <Features />
        <HowItWorks />
      </main>
    </>
  );
}

export default App;
