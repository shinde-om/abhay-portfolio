"use client";

import { useState } from "react";
import { profile } from "@/data/profile";
import { Icon } from "./ui";

/** The "buy box" — a stock page's order card, repurposed as the contact CTA. */
export default function OrderCard({ last, onContact }: { last: number; onContact: () => void }) {
  const [type, setType] = useState(profile.openTo[0]);
  const subject = encodeURIComponent(`${type} opportunity — for ${profile.fullName}`);

  return (
    <aside className="order" aria-label="Get in touch">
      <div className="order-head">
        <div>
          <div className="order-title">Get in touch</div>
          <div className="order-sub">
            {profile.ticker} · {last.toFixed(2)}
          </div>
        </div>
        <span className="pill-live">
          <span className="live-dot" aria-hidden />
          Open
        </span>
      </div>

      <div className="order-label">I&apos;m interested in</div>
      <div className="seg seg-full" role="radiogroup" aria-label="Opportunity type">
        {profile.openTo.map((t) => (
          <button key={t} role="radio" aria-checked={t === type} className={t === type ? "is-active" : ""} onClick={() => setType(t)}>
            {t}
          </button>
        ))}
      </div>

      <dl className="order-rows">
        <div>
          <dt>Availability</dt>
          <dd>{profile.availability}</dd>
        </div>
        <div>
          <dt>Location</dt>
          <dd>{profile.location.split(",")[0]}</dd>
        </div>
        <div>
          <dt>Mobility</dt>
          <dd>{profile.relocation}</dd>
        </div>
      </dl>

      <a className="btn btn-primary" href={`mailto:${profile.links.email}?subject=${subject}`}>
        Start a conversation
        <Icon name="arrow" size={16} />
      </a>
      <a className="btn btn-ghost" href={profile.links.resume} download>
        <Icon name="file" size={16} />
        Download resume
      </a>
      <button className="order-more" onClick={onContact}>
        All contact options
      </button>
    </aside>
  );
}
