import { useEffect, useRef, useState } from "react";
import {
  ArrowDown, CheckCircle2, ChevronDown, CircleAlert, LoaderCircle,
  Mail, MessagesSquare, Plane, Send,
} from "lucide-react";

const questions = [
  ["What can I do with Tripigo?",
    "Explore destinations, build a day-by-day itinerary with AI and save your favourite plans in My Trips."],
  ["How do I get a more personalised AI itinerary?",
    "In AI Planner, enter your destination, trip length, budget and interests. Check opening hours, prices and travel times before you book."],
  ["Where do the weather forecasts come from?",
    "Tripigo uses Open-Meteo for destination forecasts. Conditions can change, so check again close to your departure date."],
  ["Where can I find my saved trips?",
    "Open My Trips in the same browser and on the same device you used to save your itinerary. Clearing site data removes those saved trips."],
];

const fields = [
  { name: "name", label: "Full name", autoComplete: "name", maxLength: 100 },
  { name: "email", label: "Email address", type: "email", autoComplete: "email", maxLength: 254 },
  { name: "subject", label: "Subject", placeholder: "What can we help with?", maxLength: 150 },
  { name: "message", label: "Message", placeholder: "Tell us a little more...", maxLength: 5000 },
];

function ContactForm() {
  const pending = useRef(false);
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");
  const sending = status === "sending";

  async function submit(event) {
    event.preventDefault();
    if (pending.current) return;

    const form = event.currentTarget;
    const data = new FormData(form);
    setStatus("idle");
    setError("");

    for (const { name } of fields) {
      const value = data.get(name).trim();
      if (!value) {
        const input = form.elements.namedItem(name);
        input.setCustomValidity("Please enter a value.");
        input.reportValidity();
        return;
      }
      data.set(name, value);
    }

    const key = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY?.trim();
    if (!key || data.get("botcheck")) {
      setError("This form is currently unavailable. Please try again later.");
      return;
    }

    data.set("access_key", key);
    pending.current = true;
    setStatus("sending");
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
        signal: AbortSignal.timeout(30000),
      });
      const result = await response.json();
      if (!response.ok || result?.success !== true) {
        setError("We couldn't send your message. Please try again later.");
        setStatus("idle");
        return;
      }
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("idle");
      setError("We couldn't confirm delivery. Check your connection and try again.");
    } finally {
      pending.current = false;
    }
  }

  return (
    <form
      onSubmit={submit}
      onInput={(event) => {
        event.target.setCustomValidity("");
        setError("");
        if (status === "sent") setStatus("idle");
      }}
      className="min-w-0 rounded-3xl border border-slate-100 bg-white p-5 shadow-xl shadow-slate-900/5 sm:p-9"
    >
      <h2 className="font-heading text-2xl font-extrabold tracking-tight">Send a message</h2>
      <input hidden type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" />
      <fieldset disabled={sending} className="mt-6 grid min-w-0 gap-5 sm:grid-cols-2">
        {fields.map(({ label, name, ...props }) => {
          const multiline = name === "message";
          const Field = multiline ? "textarea" : "input";
          return (
            <label key={name} className={`min-w-0 text-sm font-bold ${multiline || name === "subject" ? "sm:col-span-2" : ""}`}>
              {label}
              <Field
                {...props}
                name={name}
                required
                rows={multiline ? 5 : undefined}
                className="mt-2 block w-full resize-y rounded-xl border border-slate-200 bg-surface px-4 py-3 text-base! font-normal! outline-none transition hover:border-slate-300 focus:border-brand-500 focus:bg-white focus:ring-4 focus:ring-brand-100"
              />
            </label>
          );
        })}
      </fieldset>
      <button disabled={sending} className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-brand-600 px-7 py-3.5 font-bold! text-white shadow-lg shadow-blue-500/20 transition enabled:hover:-translate-y-0.5 enabled:hover:bg-brand-700 disabled:cursor-wait disabled:opacity-70 sm:w-auto">
        {sending ? <LoaderCircle size={18} className="animate-spin" /> : <Send size={18} />}
        {sending ? "Sending..." : "Send Message"}
      </button>
      <div role="status">
        {status === "sent" && (
          <p className="mt-5 flex gap-2 rounded-xl bg-emerald-50 p-4 text-sm text-emerald-800">
            <CheckCircle2 size={19} /> Thanks! Your message was sent.
          </p>
        )}
      </div>
      <div role="alert">
        {error && (
          <p className="mt-5 flex gap-2 rounded-xl bg-red-50 p-4 text-sm text-red-800">
            <CircleAlert size={19} className="shrink-0" /> {error}
          </p>
        )}
      </div>
    </form>
  );
}

export default function Contact() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  return (
    <main className="bg-surface pb-20">
      <section className="relative isolate overflow-hidden bg-ink text-white">
        <img src="https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=1920&q=85" alt="" className="absolute inset-0 -z-20 size-full object-cover" />
        <div className="absolute inset-0 -z-10 bg-linear-to-r from-[#081426]/95 via-ink/75 to-ink/35" />
        <div className="mx-auto max-w-6xl px-5 pt-14 pb-24 md:px-10 md:pt-20 md:pb-32">
          <p className="mb-5 flex items-center gap-2 text-xs font-bold tracking-[0.18em] text-blue-100 uppercase">
            <Plane size={18} /> Contact us
          </p>
          <h1 className="max-w-2xl font-heading text-4xl leading-tight font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
            We'd love to <span className="text-blue-200">hear from you.</span>
          </h1>
        </div>
      </section>

      <div className="relative mx-auto -mt-12 grid max-w-6xl gap-6 px-5 md:px-10 lg:grid-cols-[2fr_3fr] lg:items-start lg:gap-9">
        <section className="rounded-3xl bg-linear-to-br from-brand-600 to-brand-700 p-6 text-white shadow-xl shadow-blue-500/15 sm:p-9">
          <h2 className="font-heading text-2xl font-extrabold tracking-tight">Get in touch</h2>
          <div className="mt-6 flex gap-4">
            <MessagesSquare className="shrink-0" />
            <div>
              <h3 className="font-bold">Questions and feedback</h3>
              <p className="mt-1 text-sm leading-6 text-blue-50">Use the form to ask about a trip, report a problem or suggest a feature. For itinerary questions, include your destination and travel dates.</p>
            </div>
          </div>
          <div className="mt-6 flex gap-4">
            <Mail className="shrink-0" />
            <div>
              <h3 className="font-bold">Replies by email</h3>
              <p className="mt-1 text-sm leading-6 text-blue-50">Enter an email address where we can reach you. Please leave out passport and payment details.</p>
            </div>
          </div>
          <a href="#faq" className="group mt-7 flex items-center gap-2 border-t border-white/20 pt-5 text-sm font-bold">
            Browse common questions <ArrowDown size={16} className="transition group-hover:translate-y-1" />
          </a>
        </section>
        <ContactForm />
      </div>

      <section id="faq" className="mx-auto mt-16 max-w-3xl px-5 lg:mt-24">
        <h2 className="mb-8 text-center font-heading text-3xl font-extrabold tracking-tight sm:text-4xl">Frequently asked questions</h2>
        {questions.map(([question, answer]) => (
          <details key={question} className="group mb-3 rounded-2xl border border-slate-200 bg-white transition hover:border-brand-500 open:border-brand-500">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 font-bold [&::-webkit-details-marker]:hidden">
              {question}
              <ChevronDown size={20} className="shrink-0 text-brand-600 transition-transform group-open:rotate-180" />
            </summary>
            <p className="px-5 pb-5 leading-7 text-muted">{answer}</p>
          </details>
        ))}
      </section>
    </main>
  );
}
