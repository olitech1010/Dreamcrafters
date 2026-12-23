"use client";
import { services, whatsappLink } from "@/lib/site";

// No server yet: the message opens in WhatsApp for the visitor to send.
// Step 6 replaces this with a stored enquiry and email notification.
export default function ContactForm() {
  function send(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const line = (label: string, key: string) => (f.get(key) ? `${label}: ${f.get(key)}\n` : "");
    const message = "Hello Dream Crafters Designs,\n" + line("Name", "name") + line("Phone", "phone") + line("Email", "email") +
      line("Service", "service") + line("Subject", "subject") + "\n" + f.get("message");
    window.location.href = whatsappLink(message);
  }
  return (
    <form className="form" onSubmit={send}>
      <label>Full name<input name="name" autoComplete="name" required /></label>
      <label>Telephone<input name="phone" type="tel" autoComplete="tel" required /></label>
      <label>Email (optional)<input name="email" type="email" autoComplete="email" /></label>
      <label>Service required
        <select name="service" defaultValue="">
          <option value="">Choose a service</option>
          {services.map(([name]) => <option key={name}>{name}</option>)}
          <option>Drawing purchase</option>
        </select>
      </label>
      <label className="full">Subject<input name="subject" /></label>
      <label className="full">Message<textarea name="message" rows={5} required /></label>
      <div className="full">
        <button className="btn" type="submit">Send Message</button>
        <p className="note">Opens WhatsApp with your message ready to send.</p>
      </div>
    </form>
  );
}
