import React from "react";

export default function Contact() {
  return (
    <section id="contact" className="section">
      <h2>Contact</h2>
      <div className="card">
        <form>
          <label>Name</label>
          <input type="text" placeholder="Your Name" />

          <label>Email</label>
          <input type="email" placeholder="you@example.com" />

          <label>Message</label>
          <textarea rows="5" placeholder="Write your message..."></textarea>

          <button type="submit">Send</button>
        </form>
      </div>
    </section>
  );
}
