"use client";
import { useState } from "react";
import { Button } from "./ui/button";
export default function Contact() {
  const [status, setStatus] = useState<"idle"|"sending"|"sent"|"error">("idle");
  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", { method: "POST", body: formData });
      if (!res.ok) throw new Error(await res.text());
      setStatus("sent");
      form.reset();
    } catch {
      setStatus("error");
    }
  }
  return (
    <section id="contact" className="section">
      <div className="container">
        <h2 className="h2">Contact</h2>
        <p className="subtle mt-2">Let’s build something great together.</p>
        <form onSubmit={onSubmit} className="card p-5 mt-6 grid gap-3">
          <div className="grid md:grid-cols-2 gap-3">
            <input required name="name" placeholder="Your name" className="h-11 rounded-xl border border-slate-300 dark:border-slate-700 bg-transparent px-3" />
            <input required name="email" type="email" placeholder="Your email" className="h-11 rounded-xl border border-slate-300 dark:border-slate-700 bg-transparent px-3" />
          </div>
          <input name="subject" placeholder="Subject (optional)" className="h-11 rounded-xl border border-slate-300 dark:border-slate-700 bg-transparent px-3" />
          <textarea required name="message" placeholder="Message" rows={5} className="rounded-xl border border-slate-300 dark:border-slate-700 bg-transparent p-3" />
          <div className="flex items-center gap-3">
            <Button type="submit" disabled={status==="sending"}>{status==="sending"?"Sending...":"Send message"}</Button>
            {status==="sent" && <p className="text-sm text-green-600">Sent! I’ll get back to you soon.</p>}
            {status==="error" && <p className="text-sm text-red-600">Error sending. Try again later.</p>}
          </div>
        </form>
      </div>
    </section>
  );
}
