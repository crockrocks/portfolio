import { useState } from "react";
import { profile } from "../content";
import Section from "./Section";

const fields = [
  { name: "name", label: "name", type: "text", autoComplete: "name" },
  { name: "email", label: "email", type: "email", autoComplete: "email" },
];

function validate(data) {
  const errors = {};
  if (!data.name.trim()) errors.name = "Enter your name";
  if (!/^\S+@\S+\.\S+$/.test(data.email.trim())) errors.email = "Enter a valid email";
  if (!data.message.trim()) errors.message = "Write a message first";
  return errors;
}

export default function Contact() {
  const empty = { name: "", email: "", message: "" };
  const [data, setData] = useState(empty);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | sent | failed

  const change = (e) => {
    setData((d) => ({ ...d, [e.target.name]: e.target.value }));
    setErrors((er) => ({ ...er, [e.target.name]: "" }));
  };

  const submit = async (e) => {
    e.preventDefault();
    const found = validate(data);
    setErrors(found);
    if (Object.keys(found).length) return;
    setStatus("sending");
    try {
      const res = await fetch(`https://formsubmit.co/ajax/${profile.email}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...data, _subject: `Portfolio message from ${data.name}` }),
      });
      if (!res.ok) throw new Error(`status ${res.status}`);
      setStatus("sent");
      setData(empty);
    } catch {
      setStatus("failed");
    }
  };

  const input =
    "mt-2 w-full rounded-md border border-line bg-panel px-3 py-2.5 font-mono text-sm text-fg " +
    "outline-none transition-colors placeholder:text-frame focus:border-lav";

  return (
    <Section id="contact" index="03" title="contact" note="say hello">
      <div className="grid gap-10 md:grid-cols-[1fr_1.4fr]">
        <div className="space-y-4 font-mono text-sm">
          <p className="max-w-sm font-sans text-base leading-relaxed text-fg/80">
            Building something with vision or LLMs, or hiring for it? Send a note.
          </p>
          <p>
            <span className="hud mr-3">mail</span>
            <a href={`mailto:${profile.email}`} className="text-lav hover:underline">{profile.email}</a>
          </p>
          <p>
            <span className="hud mr-3">in</span>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="text-lav hover:underline">linkedin.com/in/crockrocks</a>
          </p>
          <p>
            <span className="hud mr-3">gh</span>
            <a href={profile.github} target="_blank" rel="noreferrer" className="text-lav hover:underline">github.com/crockrocks</a>
          </p>
        </div>

        <form onSubmit={submit} noValidate className="space-y-5">
          <div className="grid gap-5 sm:grid-cols-2">
            {fields.map((f) => (
              <label key={f.name} className="block">
                <span className="hud">{f.label}</span>
                <input name={f.name} type={f.type} autoComplete={f.autoComplete} value={data[f.name]} onChange={change} className={input} />
                {errors[f.name] && <span className="mt-1 block font-mono text-xs text-[#ff8f8f]">{errors[f.name]}</span>}
              </label>
            ))}
          </div>
          <label className="block">
            <span className="hud">message</span>
            <textarea name="message" rows={5} value={data.message} onChange={change} className={`${input} resize-y`} />
            {errors.message && <span className="mt-1 block font-mono text-xs text-[#ff8f8f]">{errors.message}</span>}
          </label>
          <div className="flex items-center gap-4">
            <button type="submit" disabled={status === "sending"} className="btn-lav disabled:opacity-60">
              {status === "sending" ? "sending…" : "send ↵"}
            </button>
            <p className="font-mono text-xs" role="status">
              {status === "sent" && <span className="text-lime">sent. thanks, I’ll reply soon.</span>}
              {status === "failed" && (
                <span className="text-[#ff8f8f]">couldn’t send. email me directly instead.</span>
              )}
            </p>
          </div>
        </form>
      </div>
    </Section>
  );
}
