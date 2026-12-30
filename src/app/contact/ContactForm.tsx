"use client";

import { useRef, useState } from "react";
import { Send, CheckCircle2, AlertCircle } from "lucide-react";
import { SITE_CONFIG } from "@/lib/siteConfig";

const TOPICS = ["Feature Request", "Bug Report", "Feedback", "Partnership / Ads"] as const;

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState<string>(TOPICS[0]);
  const [message, setMessage] = useState("");
  const [honey, setHoney] = useState("");
  const mountedAtRef = useRef<number>(Date.now());
  const [sending, setSending] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!name.trim() || !email.trim() || !message.trim()) {
      setError("Please fill in your name, email, and message.");
      return;
    }

    // Silently drop automated bot submissions (filled honeypot or instant submit < 2.5s)
    if (honey.trim() || Date.now() - mountedAtRef.current < 2500) {
      setSubmitted(true);
      return;
    }

    setSending(true);
    try {
      const endpoint =
        SITE_CONFIG.contactFormEndpoint.trim() ||
        "https://formsubmit.co/ajax/annuradha3651@gmail.com";

      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          _replyto: email.trim(),
          topic,
          message: message.trim(),
          _honey: honey,
          _cc: "shukla.pravesh7@gmail.com",
          _subject: `QuickSevaTool Contact: ${topic}`,
          _template: "table",
          _captcha: "false",
        }),
      });
      if (!res.ok) throw new Error("Could not send message. Please try again.");
      setSubmitted(true);
      setName("");
      setEmail("");
      setMessage("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setSending(false);
    }
  };

  if (submitted) {
    return (
      <div className="m-card p-6 sm:p-8 text-center space-y-3">
        <CheckCircle2 className="h-10 w-10 text-emerald-600 mx-auto" />
        <h2 className="text-xl font-bold text-slate-900">Thank you for reaching out!</h2>
        <p className="text-sm text-slate-600 max-w-md mx-auto">
          Your message has been received. We appreciate your feedback and use it to keep improving{" "}
          {SITE_CONFIG.name}.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="m-chip active mt-2"
        >
          Send Another Message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="m-card p-5 sm:p-7 space-y-5">
      {/* Honeypot field to trap automated spam bots */}
      <input
        type="text"
        name="_honey"
        value={honey}
        onChange={(e) => setHoney(e.target.value)}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="sr-only"
      />
      <div className="space-y-2">
        <div className="text-xs font-semibold text-slate-600">What is this regarding?</div>
        <div className="flex flex-wrap gap-2">
          {TOPICS.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTopic(t)}
              className={`m-chip ${topic === t ? "active" : ""}`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-x-5 gap-y-2 sm:grid-cols-2">
        <div className="m-input-field">
          <input
            id="contactName"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
            required
          />
          <label htmlFor="contactName">Your Name</label>
        </div>

        <div className="m-input-field">
          <input
            id="contactEmail"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            required
          />
          <label htmlFor="contactEmail">Email Address</label>
        </div>
      </div>

      <div className="m-input-field">
        <textarea
          id="contactMessage"
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us how we can help or what feature you'd like next..."
          required
        />
        <label htmlFor="contactMessage">Message</label>
      </div>

      {error && (
        <div className="flex items-start gap-2 rounded-xl bg-rose-50 border border-rose-200 px-4 py-3 text-xs sm:text-sm text-rose-800">
          <AlertCircle className="h-4 w-4 text-rose-600 shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      <button type="submit" disabled={sending} className="m-btn w-full sm:w-auto">
        <Send className="h-4 w-4" />
        <span>{sending ? "Sending..." : "Send Message"}</span>
      </button>
    </form>
  );
}
