import type { Metadata } from "next";
import LegalPage, { type LegalSection } from "@/components/scrollbook/LegalPage";

export const metadata: Metadata = { title: "Privacy Policy | Scrollbook" };

const SECTIONS: LegalSection[] = [
  { h: "What we keep", p: [
    "Your account: how you signed in (Apple, Google or email), your email if you used it, and the name you gave us.",
    "Your reading: the stories you open, finish, save or skip, your interests, your daily goal and your streak.",
    "What you write: your highlights, comments and the questions you ask in Ask this story.",
  ] },
  { h: "Where it's kept", p: [
    "While Scrollbook is a prototype, all of this stays in your browser on this device. It isn't sent to our servers or shared between your devices.",
    "The one exception is Ask this story: see below.",
  ] },
  { h: "Ask this story", p: [
    "When you ask a question, we send it, with the story and any passage you selected, to Anthropic's Claude API to write the answer. We don't send your name, email or reading history with it.",
    "Under Anthropic's commercial terms, what's sent through its API isn't used to train its models by default.",
  ] },
  { h: "What we don't do", p: [
    "We don't sell your data, show ads or use advertising trackers.",
  ] },
  { h: "Links to sources", p: [
    "Every story links to its sources on other websites. When you open one, that site's own privacy policy applies.",
  ] },
  { h: "Your choices", p: [
    "You can change your name, interests and daily goal in your profile, clear your reading history there, or sign out. Clearing this site's data in your browser removes everything we keep.",
  ] },
  { h: "Children", p: ["Scrollbook isn't meant for children under 13, and we don't knowingly keep their data."] },
  { h: "Changes to this policy", p: ["If we change how we handle your data in a way that matters, for example once accounts move to our servers, we'll tell you in the app before it applies."] },
  { h: "Contact", p: ["Privacy questions or requests: [privacy email to be added before launch]."] },
];

export default function PrivacyRoute() {
  return <LegalPage title="Privacy Policy" updated="November 28, 2026" sections={SECTIONS} other={{ href: "/terms", label: "Terms of Service" }}
    summary="The short version: your reading and notes stay in your browser, questions you ask go to Claude to be answered, and we never sell your data or show ads." />;
}
