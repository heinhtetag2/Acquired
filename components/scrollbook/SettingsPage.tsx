"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { clearHistory, loadAccount, onProfileChange, resetOnboarding, signOut, type Account } from "@/lib/profile";

/* Settings, behind the gear on your profile: Account (how you signed in, sign out) and App (the welcome tour, about,
   the legal pages, clear reading history). A plain grouped list, like a phone's settings, so it reads apart from the
   profile. Only settings that really do something are listed: no switches for features that don't exist yet. */

const ic = { fill: "none", stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round", strokeLinejoin: "round" } as const;
const ChevronIcon = () => (<svg viewBox="0 0 24 24" aria-hidden><path d="m9.5 6 6 6-6 6" {...ic} /></svg>);
const BackIcon = () => (<svg viewBox="0 0 24 24" aria-hidden><path d="M15 5.5 8.5 12l6.5 6.5" {...ic} /></svg>);
const METHOD: Record<Account["method"], string> = { apple: "Apple", google: "Google", email: "Email" };

export default function SettingsPage() {
  const router = useRouter();
  const [account, setAccount] = useState<Account | null>(null);
  useEffect(() => { const load = () => setAccount(loadAccount()); load(); return onProfileChange(load); }, []);
  // actions that can't be undone ask once: the first tap arms them ("Tap again to …"), a second tap within 4s does it
  const [armed, setArmed] = useState<"" | "signout" | "clear">("");
  useEffect(() => { if (!armed) return; const t = setTimeout(() => setArmed(""), 4000); return () => clearTimeout(t); }, [armed]);
  const [cleared, setCleared] = useState(false);

  return (
    <div className="me" data-theme="dark">
      <div className="me__titlebar">
        <Link href="/me" className="me__titlebar-btn me__titlebar-btn--back" aria-label="Back to your profile"><BackIcon /></Link>
        <h1 className="me__titlebar-h">Settings</h1>
      </div>
      <div className="me__inner">
        {/* account: how you signed in, and sign out (sign-in is a demo kept in this browser) */}
        <section className="me__group" aria-labelledby="me-account">
          <h2 id="me-account" className="me__group-title t-label-xs">Account</h2>
          <div className="me__rows">
            {account ? (
              <>
                <div className="me__row"><span>Signed in with</span><span className="me__row-val">{METHOD[account.method]}</span></div>
                {account.email && <div className="me__row"><span>Email</span><span className="me__row-val">{account.email}</span></div>}
                <button type="button" className={`me__row me__row--danger${armed === "signout" ? " is-armed" : ""}`}
                  onClick={() => { if (armed !== "signout") return setArmed("signout"); signOut(); router.push("/welcome"); }}>
                  <span>{armed === "signout" ? "Tap again to sign out" : "Sign out"}</span>
                </button>
              </>
            ) : (
              <Link href="/welcome" className="me__row" onClick={() => resetOnboarding()}><span>Create an account or log in</span><ChevronIcon /></Link>
            )}
          </div>
        </section>

        {/* app */}
        <section className="me__group" aria-labelledby="me-app">
          <h2 id="me-app" className="me__group-title t-label-xs">App</h2>
          <div className="me__rows">
            <button type="button" className="me__row" onClick={() => { resetOnboarding(); router.push("/welcome"); }}><span>Replay the welcome tour</span><ChevronIcon /></button>
            <Link href="/about" className="me__row"><span>About Scrollbook</span><ChevronIcon /></Link>
            <Link href="/terms" className="me__row"><span>Terms of Service</span><ChevronIcon /></Link>
            <Link href="/privacy" className="me__row"><span>Privacy Policy</span><ChevronIcon /></Link>
            <button type="button" className={`me__row me__row--danger${armed === "clear" ? " is-armed" : ""}`} disabled={cleared}
              onClick={() => { if (armed !== "clear") return setArmed("clear"); clearHistory(); setArmed(""); setCleared(true); }}>
              <span>{cleared ? "Reading history cleared" : armed === "clear" ? "Tap again to clear your reading history" : "Clear reading history"}</span>
            </button>
          </div>
          <p className="me__fine">Saves and highlights stay when you clear your history. Everything is kept in this browser for now.</p>
        </section>
      </div>
    </div>
  );
}
