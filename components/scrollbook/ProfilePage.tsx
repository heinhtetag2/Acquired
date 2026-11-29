"use client";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { FREE_PER_DAY, PLUS_PRICE, isPlus, onPlusChange, setPlus } from "@/lib/plus";
import { GOALS, dayKey, loadGoal, loadInterests, loadName, onboardedAt, onProfileChange, readsByDay, saveGoal, saveInterests, saveName, streak } from "@/lib/profile";

/* You (the profile):
   who you are → today (goal + streak) → this week → topics you read most → recently read →
   your interests and daily goal (small things edit right here; the interests list opens its own screen) →
   Plus. Account and app settings live on their own page (/settings), behind the gear in the title bar. */

export type StoryInfo = { title: string; art?: string; topic: string };

const ic = { fill: "none", stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round", strokeLinejoin: "round" } as const;
// settings: a plain gear (a toothed ring around a hole), 24px grid, same stroke as the bar's other icons
const GearIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden>
    <path d="M10.3 3.5h3.4l.5 2.3 1.7 1 2.2-.8 1.7 2.9-1.7 1.6v2l1.7 1.6-1.7 2.9-2.2-.8-1.7 1-.5 2.3h-3.4l-.5-2.3-1.7-1-2.2.8L4.2 16l1.7-1.6v-2L4.2 10.8 5.9 7.9l2.2.8 1.7-1z" {...ic} strokeWidth={1.5} />
    <circle cx="12" cy="12" r="2.75" {...ic} strokeWidth={1.5} />
  </svg>
);
const DAY = 86_400_000;

export default function ProfilePage({ stories, topics }: { stories: Record<string, StoryInfo>; topics: { slug: string; title: string }[] }) {
  const [ready, setReady] = useState(false);
  const [name, setName] = useState("");
  const [editing, setEditing] = useState(false);        // the name sheet
  const [editingTopics, setEditingTopics] = useState(false); // the interests sheet
  const [goal, setGoal] = useState(3);
  const [interests, setInterests] = useState<string[]>([]);
  const [days, setDays] = useState<Record<string, string[]>>({});
  const [since, setSince] = useState<number | null>(null);
  const [plus, setPlusState] = useState(false);
  useEffect(() => { const sync = () => setPlusState(isPlus()); sync(); return onPlusChange(sync); }, []);

  useEffect(() => {
    const load = () => {
      setName(loadName()); setGoal(loadGoal()); setInterests(loadInterests()); setDays(readsByDay());
      setSince(onboardedAt()); setReady(true);
    };
    load();
    return onProfileChange(load);
  }, []);

  const today = days[dayKey()]?.length ?? 0;
  const run = streak(days);
  const allRead = useMemo(() => [...new Set(Object.values(days).flat())].filter((s) => stories[s]), [days, stories]);
  // the last 7 days, oldest first
  const week = Array.from({ length: 7 }, (_, i) => { const d = new Date(Date.now() - (6 - i) * DAY); return { key: dayKey(d), label: d.toLocaleDateString("en-US", { weekday: "narrow" }), n: days[dayKey(d)]?.length ?? 0 }; });
  const weekMax = Math.max(goal, ...week.map((w) => w.n));
  const weekTotal = week.reduce((n, w) => n + w.n, 0);
  // topics you read most
  const topTopics = useMemo(() => {
    const m = new Map<string, number>();
    allRead.forEach((s) => m.set(stories[s].topic, (m.get(stories[s].topic) ?? 0) + 1));
    return [...m.entries()].sort((a, b) => b[1] - a[1]).slice(0, 4);
  }, [allRead, stories]);
  const recent = useMemo(() => Object.entries(days).sort((a, b) => (a[0] < b[0] ? 1 : -1)).flatMap(([, l]) => [...l].reverse()).filter((s, i, a) => stories[s] && a.indexOf(s) === i).slice(0, 6), [days, stories]);

  const shown = name || "Reader";
  const sinceText = since ? new Date(since).toLocaleDateString("en-US", { month: "long", year: "numeric" }) : null;

  return (
    <div className="me" data-theme="dark">
      {/* the page's name in a bar under the top nav, like the Shelf's "Your shelf", so you know where you are */}
      <div className="me__titlebar"><h1 className="me__titlebar-h">Your profile</h1><Link href="/settings" className="me__titlebar-btn" aria-label="Settings"><GearIcon /></Link></div>
      <div className="me__inner">
        {/* who: a small serif monogram, your name in sentence case, and when you started */}
        <header className="me__head">
          <span className="me__avatar" aria-hidden>{shown[0].toUpperCase()}</span>
          <div className="me__who">
            {/* the header never changes shape: Edit opens a small sheet (a centred dialog on computers), like a phone's settings */}
            <div className="me__name-row">
              <h2 className="me__name">{ready ? shown : "\u00a0"}</h2>
              <button type="button" className="me__edit-name t-label-xs" onClick={() => setEditing(true)} aria-haspopup="dialog" aria-label="Edit your name">Edit</button>
            </div>
            <p className="me__since">{sinceText ? `Reading since ${sinceText}` : "Welcome to Scrollbook"}</p>
          </div>
        </header>

        {/* today, compact: the count and where it stands on one line, the goal as thin bars, the streak as a label */}
        <section className="me__day" aria-label="Today">
          <div className="me__day-top">
            <p className="t-label-xs">Today</p>
            <p className={`t-label-xs${run ? " is-on" : ""}`}>{run ? `${run}-day streak` : "No streak yet"}</p>
          </div>
          <p className="me__day-count">
            <b>{today}</b> {today === 1 ? "story" : "stories"}
            <span> · {today >= goal ? "goal done" : `${goal - today} to go`}</span>
          </p>
          <div className="me__day-bars" role="img" aria-label={`${Math.min(today, goal)} of ${goal} for today's goal`}>
            {Array.from({ length: goal }, (_, k) => <span key={k} className={k < today ? "is-on" : ""} />)}
            {today > goal && <em className="t-label-xs">+{today - goal}</em>}
          </div>
        </section>

        {/* this week */}
        <section className="me__card" aria-label="This week">
          <div className="me__card-head"><h2 className="t-label-xs">This week</h2><span className="t-label-xs">{weekTotal} {weekTotal === 1 ? "story" : "stories"}</span></div>
          <div className="me__week">
            {week.map((w) => (
              <div key={w.key} className={`me__bar${w.key === dayKey() ? " is-today" : ""}${w.n >= goal ? " is-met" : ""}`}>
                <span className="me__bar-track"><span style={{ height: `${(w.n / weekMax) * 100}%` }} /></span>
                <span className="t-label-xs">{w.label}</span>
              </div>
            ))}
            {/* daily goal as a dashed line across the bars (bars are 96px tall over a 24px label row) */}
            <span className="me__goal-line" style={{ bottom: 24 + (goal / weekMax) * 96 }} aria-hidden><span className="t-label-xs">Goal</span></span>
          </div>
        </section>

        {/* most-read topics */}
        <section className="me__card" aria-label="Topics you read most">
          <div className="me__card-head"><h2 className="t-label-xs">You read most about</h2></div>
          {topTopics.length ? (
            <ul className="me__topics">
              {topTopics.map(([t, n]) => (
                <li key={t}><span className="me__topic-name">{t}</span><span className="me__topic-bar"><span style={{ width: `${(n / topTopics[0][1]) * 100}%` }} /></span><span className="t-label-xs">{n}</span></li>
              ))}
            </ul>
          ) : <p className="me__empty">Read a few stories and your favourite topics show up here.</p>}
        </section>

        {/* recently read */}
        {recent.length > 0 && (
          <section className="me__card" aria-label="Recently read">
            <div className="me__card-head"><h2 className="t-label-xs">Recently read</h2></div>
            <div className="me__recent">
              {recent.map((s) => (
                <Link key={s} prefetch={false} href={`/scrollbook/${s}`} className="me__recent-item">
                  <span className="me__recent-art">{stories[s].art && <img src={stories[s].art} alt="" loading="lazy" />}</span>
                  <span className="me__recent-title">{stories[s].title}</span>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* settings: interests + goal */}
        <section className="me__card" aria-label="Your interests">
          <div className="me__card-head"><h2 className="t-label-xs">Your interests</h2><button type="button" className="me__edit t-label-xs" onClick={() => setEditingTopics(true)} aria-haspopup="dialog">Edit</button></div>
          {interests.length ? (
            <div className="me__chips">{interests.map((s) => <span key={s} className="me__chip">{topics.find((t) => t.slug === s)?.title ?? s}</span>)}</div>
          ) : <p className="me__empty">Pick a few topics and Discover deals them first. <button type="button" className="me__inline-link" onClick={() => setEditingTopics(true)}>Choose interests</button></p>}
        </section>

        <section className="me__card" aria-label="Daily goal">
          <div className="me__card-head"><h2 className="t-label-xs">Daily goal</h2></div>
          <div className="me__seg" role="radiogroup" aria-label="Daily goal">
            {GOALS.map((g) => (
              <button key={g.n} type="button" role="radio" aria-checked={goal === g.n} className={goal === g.n ? "is-on" : ""} onClick={() => saveGoal(g.n)}>
                <b>{g.n}</b><span className="t-label-xs">{g.label}</span>
              </button>
            ))}
          </div>
        </section>

        {/* membership (demo): Plus on/off, so the paywall can be shown and lifted */}
        <section className={`me__card me__plus${plus ? " is-on" : ""}`} aria-label="Scrollbook Plus">
          <div className="me__card-head"><h2 className="t-label-xs">Scrollbook Plus</h2><span className="t-label-xs">{plus ? "Active · demo" : "Free plan"}</span></div>
          <p className="me__plus-main">{plus ? "Unlimited stories every day, and every new story the day it lands." : `${FREE_PER_DAY} full stories a day, unlimited cards. Plus is ${PLUS_PRICE.month}/month after a 7-day free trial.`}</p>
          <button type="button" className="me__plus-btn" onClick={() => setPlus(!plus)}>{plus ? "Turn off Plus (demo)" : "Try 7 days free"}</button>
        </section>

      </div>

      <NameSheet open={editing} name={name} onClose={() => setEditing(false)} onSave={(v) => { saveName(v); setEditing(false); }} />
      <TopicsSheet open={editingTopics} picked={interests} topics={topics} onClose={() => setEditingTopics(false)}
        onSave={(v) => { saveInterests(v); setEditingTopics(false); try { Object.keys(sessionStorage).filter((k) => k.startsWith("scrollbook:deck")).forEach((k) => sessionStorage.removeItem(k)); } catch {} }} />
    </div>
  );
}

/* The profile's edit sheets share one frame: it slides up from the bottom on phones (a centred dialog on computers),
   with a title, a line under it, the content, and Cancel / Save. Escape or tapping outside closes it. */
function Sheet({ open, title, sub, onClose, onSubmit, canSave, children }: {
  open: boolean; title: string; sub: string; onClose: () => void; onSubmit: () => void; canSave: boolean; children: React.ReactNode;
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);
  return (
    <div className={`me-sheet${open ? " is-open" : ""}`} aria-hidden={!open} inert={!open}>
      <div className="me-sheet__bg" onClick={onClose} />
      <form className="me-sheet__panel" role="dialog" aria-modal="true" aria-label={title} onSubmit={(e) => { e.preventDefault(); if (canSave) onSubmit(); }}>
        <span className="me-sheet__grab" aria-hidden />
        <h2 className="me-sheet__title">{title}</h2>
        <p className="me-sheet__sub">{sub}</p>
        {children}
        <div className="me-sheet__acts">
          <button type="button" className="me-sheet__btn" onClick={onClose}>Cancel</button>
          <button type="submit" className="me-sheet__btn is-primary" disabled={!canSave}>Save</button>
        </div>
      </form>
    </div>
  );
}

/* Edit your name. The field is 17px so iPhones don't zoom in when it's focused. */
function NameSheet({ open, name, onClose, onSave }: { open: boolean; name: string; onClose: () => void; onSave: (v: string) => void }) {
  const [v, setV] = useState(name);
  const field = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (!open) return;
    setV(name);
    const t = setTimeout(() => { field.current?.focus({ preventScroll: true }); field.current?.select(); }, 280); // after the sheet has slid in
    return () => clearTimeout(t);
  }, [open]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <Sheet open={open} title="Your name" sub="This is how Scrollbook greets you." onClose={onClose} onSubmit={() => onSave(v)} canSave={v.trim().length > 0}>
      <input ref={field} className="me-sheet__input" value={v} onChange={(e) => setV(e.target.value)} maxLength={30} placeholder="First name"
        autoComplete="given-name" enterKeyHint="done" aria-label="Your name" />
    </Sheet>
  );
}

/* Edit your interests: tap topics on or off (at least 2, like onboarding). Saving deals a fresh deck from them. */
const MIN_TOPICS = 2;
function TopicsSheet({ open, picked, topics, onClose, onSave }: {
  open: boolean; picked: string[]; topics: { slug: string; title: string }[]; onClose: () => void; onSave: (v: string[]) => void;
}) {
  const [v, setV] = useState<string[]>(picked);
  useEffect(() => { if (open) setV(picked); }, [open]); // eslint-disable-line react-hooks/exhaustive-deps
  const toggle = (slug: string) => setV((x) => (x.includes(slug) ? x.filter((s) => s !== slug) : [...x, slug]));
  const short = MIN_TOPICS - v.length;
  return (
    <Sheet open={open} title="Your interests" sub={short > 0 ? `Pick ${short} more. Discover deals these first.` : "Discover deals these first."}
      onClose={onClose} onSubmit={() => onSave(v)} canSave={short <= 0}>
      <div className="me-sheet__chips" role="group" aria-label="Topics">
        {topics.map((t) => (
          <button key={t.slug} type="button" className={`me-sheet__chip${v.includes(t.slug) ? " is-on" : ""}`} aria-pressed={v.includes(t.slug)} onClick={() => toggle(t.slug)}>{t.title}</button>
        ))}
      </div>
    </Sheet>
  );
}
