export function Contact() {
  return (
    <section id="contact" className="contact">
      <div className="section-heading">
        <p className="eyebrow">Contact</p>
        <h2>Contact Me</h2>
      </div>

      <form className="contact-form">
        <input type="text" placeholder="Your Name" />

        <input type="email" placeholder="Your Email" />

        <textarea rows="5" placeholder="Your Message" />
        <button onClick={()=>console.log("Button Clicked")}>Send Message to console</button>
        <button onClick={()=>alert("Button Clicked")}>Send alert</button>
      </form>
    </section>
  );
}
