import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Events from "./components/Events";
import Join from "./components/Join";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main className="bg-[#05070A]">
      <Navbar />
      <Hero />
      <About />
      <Events/>
      <Join/>
      <Footer/>
    </main>
  );
}