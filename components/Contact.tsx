"use client";

import { useState, type FormEvent } from "react";
import emailjs from "@emailjs/browser";
import { ArrowUp, ArrowUpRight, Mail, Phone } from "lucide-react";

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">("idle");

  async function sendEmail(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    const form = event.currentTarget;
    setStatus("sending");
    try {
      await emailjs.sendForm(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!,
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!,
        form,
        process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY!,
      );
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("failed");
    }
  }

  return (
    <section id="contact">
      <div className="container section contact-grid">
        <div>
          <h2>
            Let’s talk<span>.</span>
          </h2>
          <p>Have a project or a role in mind? Get in touch.</p>
          <a href="mailto:mir2005mirzeyev@gmail.com">
            <Mail size={19} />
            mir2005mirzeyev@gmail.com
          </a>
          <a href="tel:+994503765575">
            <Phone size={19} />
            +994 50 376 55 75
          </a>
          <a href="https://wa.me/994503765575" target="_blank" rel="noopener noreferrer">
            WhatsApp <ArrowUpRight size={18} />
          </a>
        </div>
        <form onSubmit={sendEmail}>
          <label>
            Name
            <input name="user_name" autoComplete="name" required />
          </label>
          <label>
            Email
            <input name="user_email" type="email" autoComplete="email" required />
          </label>
          <label>
            Message
            <textarea name="message" rows={4} required />
          </label>
          <button className="button primary" type="submit" disabled={status === "sending"}>
            {status === "sending" ? "Sending…" : "Send message"} <ArrowUpRight size={18} />
          </button>
          <div role="status">
            {status === "sent" && "Thanks! Your message was sent."}
            {status === "failed" &&
              "Couldn’t send your message. Please try again or email me directly."}
          </div>
        </form>
      </div>
      <footer className="container">
        <span>© {new Date().getFullYear()} Mirze Mirzeyev</span>
        <a href="#home">
          Back to top <ArrowUp size={16} />
        </a>
      </footer>
    </section>
  );
}
