import Navbar from "./components/Navbar";
import Hero from "./sections/Hero";
import Services from "./sections/Services";
import About from "./sections/About";
import WhyChooseUs from "./sections/WhyChooseUs";
import ServiceStandards from "./sections/ServiceStandards";
import Contact from "./sections/Contact";
import Footer from "./sections/Footer";

function App() {
  return (
    <>
      <a
        href="#main-content"
        className="sr-only z-[100] rounded-sm bg-[#F9BC06] px-4 py-3 font-semibold text-[#20242E] focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:outline-none focus:ring-2 focus:ring-[#20242E] focus:ring-offset-2"
      >
        Skip to main content
      </a>
      <Navbar />
      <main id="main-content" tabIndex={-1} className="outline-none">
        <Hero />
        <Services />
        <About />
        <WhyChooseUs />
        <ServiceStandards />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;
