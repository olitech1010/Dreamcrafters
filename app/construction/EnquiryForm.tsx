"use client";
import { whatsappLink } from "@/lib/site";

// No server yet: the enquiry opens in WhatsApp, where files can be attached.
// Step 6 replaces this with stored enquiries and uploads.
const fields: [string, string][] = [["name", "Name"], ["phone", "Phone"], ["email", "Email"], ["location", "Project location"], ["type", "Construction type"], ["plot", "Plot / site information"], ["budget", "Estimated budget"]];

export default function EnquiryForm() {
  function send(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const lines = fields.filter(([k]) => f.get(k)).map(([k, label]) => `${label}: ${f.get(k)}`).join("\n");
    window.location.href = whatsappLink(`Construction quotation request\n${lines}\n\n${f.get("description")}`);
  }
  return (
    <form className="form" onSubmit={send}>
      <label>Full name<input name="name" autoComplete="name" required /></label>
      <label>Phone<input name="phone" type="tel" autoComplete="tel" required /></label>
      <label>Email (optional)<input name="email" type="email" autoComplete="email" /></label>
      <label>Project location<input name="location" required /></label>
      <label>Construction type
        <select name="type" required defaultValue="">
          <option value="" disabled>Choose one</option>
          {["Residential building", "Commercial building", "Industrial building", "Foundation or structural works", "Roofing and trusses", "Renovation or remodelling", "Finishing works", "Project management"].map((t) => <option key={t}>{t}</option>)}
        </select>
      </label>
      <label>Estimated budget (GH₵)<input name="budget" inputMode="numeric" /></label>
      <label className="full">Plot or site information<input name="plot" placeholder="Plot size, ground conditions, existing structures" /></label>
      <label className="full">Description<textarea name="description" rows={5} required /></label>
      <div className="full">
        <button className="btn" type="submit">Request Construction Quotation</button>
        <p className="note">Opens WhatsApp with your request. Attach plans or site photos in the chat before or after sending.</p>
      </div>
    </form>
  );
}
