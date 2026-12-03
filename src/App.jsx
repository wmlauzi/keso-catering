
import Navbar from "./components/Navbar";
import Hero from "./sections/Hero";
import Services from "./sections/Services";
import Cleaning from "./sections/Cleaning";
import Catering from "./sections/Catering";
import About from "./sections/About";
import WhyChooseUs from "./sections/WhyChooseUs";
import Gallery from "./sections/Gallery";
import QuoteForm from "./sections/QuoteForm";
import FAQs from "./sections/FAQs";
import Contact from "./sections/Contact";
import Footer from "./sections/Footer";

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Cleaning />
        <Catering />
        <About />
        <WhyChooseUs />
        <Gallery />
        <QuoteForm />
        <FAQs />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;
