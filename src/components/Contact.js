import React from "react";

function Contact() {
  return (
    <section id="contact" className="contact">
      <h2>Contact Me</h2>
      <form>
        <input type="text" placeholder="Your Name" required />
        <input type="email" placeholder="Your Email" required />
        <textarea placeholder="Your Message"></textarea>
        <button type="submit">Send</button>
      </form>
      <p>Or connect with me on <a href="https://linkedin.com">LinkedIn</a></p>
    </section>
  );
}

export default Contact;
