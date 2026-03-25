import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { WorldMap } from "./components/WorldMap";
import { PoweringFuture } from "./components/PoweringFuture";
import { Solutions } from "./components/Solutions";
import { Services } from "./components/Services";
import { Process } from "./components/Process";
import { Projects } from "./components/Projects";
import { Testimonials } from "./components/Testimonials";
import { Blog } from "./components/Blog";
import { FAQ } from "./components/FAQ";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <Hero />
        <WorldMap />
        <PoweringFuture />
        <Solutions />
        <Services />
        <Process />
        <Projects />
        <Testimonials />
        <Blog />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
