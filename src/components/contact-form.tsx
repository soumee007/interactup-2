"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Check, Copy, ExternalLink, Send } from "lucide-react";

type ContactDraft = {
  name: string;
  email: string;
  topic: string;
  message: string;
};

const initialDraft: ContactDraft = { name: "", email: "", topic: "Partnership", message: "" };

export default function ContactForm() {
  const [draft, setDraft] = useState(initialDraft);
  const [prepared, setPrepared] = useState(false);
  const [status, setStatus] = useState("");

  function updateDraft(field: keyof ContactDraft, value: string) {
    setDraft((current) => ({ ...current, [field]: value }));
    setPrepared(false);
    setStatus("");
  }

  function prepareMessage(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPrepared(true);
    setStatus("Your message is ready. This preview does not send or store it on a server.");
  }

  async function copyMessage() {
    const text = `Name: ${draft.name}\nEmail: ${draft.email}\nTopic: ${draft.topic}\n\n${draft.message}`;
    try {
      await navigator.clipboard.writeText(text);
      setStatus("Message copied. You can paste it into the official contact form.");
    } catch {
      setStatus("Clipboard access is unavailable. Select and copy the prepared message below.");
    }
  }

  return (
    <div className="contact-layout mt-14">
      <form className="contact-form" onSubmit={prepareMessage}>
        <div className="grid gap-5 sm:grid-cols-2">
          <label>
            <span>Your name</span>
            <input required value={draft.name} onChange={(event) => updateDraft("name", event.target.value)} autoComplete="name" />
          </label>
          <label>
            <span>Email address</span>
            <input required type="email" value={draft.email} onChange={(event) => updateDraft("email", event.target.value)} autoComplete="email" />
          </label>
        </div>
        <label>
          <span>What would you like to discuss?</span>
          <select value={draft.topic} onChange={(event) => updateDraft("topic", event.target.value)}>
            <option>Partnership</option>
            <option>Community</option>
            <option>Programs</option>
            <option>General question</option>
          </select>
        </label>
        <label>
          <span>Your message</span>
          <textarea required minLength={10} rows={5} value={draft.message} onChange={(event) => updateDraft("message", event.target.value)} placeholder="Tell us a little about your idea..." />
        </label>
        <button className="contact-submit" type="submit">Prepare message <Send size={16} /></button>
        <p className="contact-privacy-note">This concept form works in your browser only. It does not transmit or store personal information.</p>
        {status && <p className="contact-status" role="status">{status}</p>}
        {prepared && (
          <div className="contact-prepared" aria-label="Prepared message">
            <div className="contact-prepared-heading"><span><Check size={15} /> Message preview</span><button type="button" onClick={copyMessage}><Copy size={14} /> Copy</button></div>
            <strong>{draft.topic} · {draft.name}</strong>
            <small>{draft.email}</small>
            <p>{draft.message}</p>
          </div>
        )}
      </form>

      <aside className="contact-aside">
        <span>READY TO CONNECT?</span>
        <h2>Take your idea to the official team.</h2>
        <p>Use the prepared message above, then continue through InteractUp’s official website. This prototype does not claim to submit enquiries.</p>
        <a href="https://www.interactup.in/" target="_blank" rel="noreferrer">
          Visit InteractUp official site <ExternalLink size={15} />
        </a>
        <Link href="/about">Learn about the project <ArrowUpRight size={15} /></Link>
      </aside>
    </div>
  );
}
