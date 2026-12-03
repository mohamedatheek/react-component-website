import Header from "../components/Header";
import Hero from "../components/Hero";
import Footer from "../components/Footer";

function Home() {
  return (
    <>
      <Header />

      <main>
        <Hero />

        <section id="about" className="section">
          <h2>About Us</h2>
          <p>
            TechNova is a technology company focused on
            creating modern and innovative digital solutions.
          </p>
        </section>

        <section id="services" className="section services">
          <h2>Our Services</h2>

          <div className="service-grid">

            <div className="service-card">
              <h3>Web Development</h3>
              <p>Modern and responsive websites.</p>
            </div>

            <div className="service-card">
              <h3>UI/UX Design</h3>
              <p>Creative and user-friendly interfaces.</p>
            </div>

            <div className="service-card">
              <h3>Digital Solutions</h3>
              <p>Technology solutions for your business.</p>
            </div>

          </div>
        </section>

        <section id="contact" className="section">
          <h2>Contact Us</h2>
          <p>Email: contact@example.com</p>
        </section>
      </main>

      <Footer />
    </>
  );
}

export default Home;