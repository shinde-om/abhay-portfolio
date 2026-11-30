"use client";

import { useState } from "react";
import { profile } from "@/data/profile";
import { Icon, Section } from "../ui";

const TOPICS = ["Job opportunity", "Internship", "Collaboration", "Just saying hi"];

export default function Contact() {
  const [name, setName] = useState("");
  const [topic, setTopic] = useState(TOPICS[0]);
  const [msg, setMsg] = useState("");

  const mailto = `mailto:${profile.links.email}?subject=${encodeURIComponent(`${topic} — from ${name || "your portfolio"}`)}&body=${encodeURIComponent(msg)}`;

  const directory = [
    { icon: "mail" as const, k: "Email", v: profile.links.email, href: `mailto:${profile.links.email}` },
    { icon: "linkedin" as const, k: "LinkedIn", v: profile.links.linkedin.replace(/^https?:\/\/(www\.)?/, ""), href: profile.links.linkedin },
    { icon: "file" as const, k: "Resume", v: "Download PDF", href: profile.links.resume },
  ];

  return (
    <div className="stack-lg">
      <Section title="Contact">
        <p className="about">
          {profile.status}. The fastest way to reach me is email — I usually reply within a day.
        </p>
        <ul className="directory">
          {directory.map((d) => (
            <li key={d.k}>
              <a href={d.href} target={d.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">
                <span className="directory-icon">
                  <Icon name={d.icon} size={18} />
                </span>
                <span className="directory-text">
                  <span className="muted small">{d.k}</span>
                  <span>{d.v}</span>
                </span>
                <Icon name="chevron" size={16} />
              </a>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Send a message">
        <form
          className="form"
          onSubmit={(e) => {
            e.preventDefault();
            window.location.href = mailto;
          }}
        >
          <div className="form-row">
            <label>
              <span>Your name</span>
              <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Jane Doe" autoComplete="name" />
            </label>
            <label>
              <span>Topic</span>
              <select value={topic} onChange={(e) => setTopic(e.target.value)}>
                {TOPICS.map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
            </label>
          </div>
          <label>
            <span>Message</span>
            <textarea rows={5} value={msg} onChange={(e) => setMsg(e.target.value)} placeholder="Tell me about the role, the team or the idea." />
          </label>
          <div className="form-foot">
            <button type="submit" className="btn btn-primary">
              Send message
              <Icon name="arrow" size={16} />
            </button>
            <span className="muted small">Opens in your email app.</span>
          </div>
        </form>
      </Section>
    </div>
  );
}
