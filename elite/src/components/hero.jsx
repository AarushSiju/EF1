import heroImage from "./assets/hero.png";

export function Hero() {
  return (
    <section id="home" className="hero-section">
        <div className="hero-content">
        <img src={heroImage} alt="Abstract web development preview" />
      </div>
    </section>
  );
}
