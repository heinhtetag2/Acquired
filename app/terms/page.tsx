import type { Metadata } from "next";
import LegalPage, { type LegalSection } from "@/components/scrollbook/LegalPage";
import { FREE_PER_DAY, PLUS_PRICE } from "@/lib/plus";

export const metadata: Metadata = { title: "Terms of Service | Scrollbook" };

const SECTIONS: LegalSection[] = [
  { h: "Using Scrollbook", p: [
    "Scrollbook is an app of short, true stories about companies, people and culture, each one written from the public sources linked at its end.",
    "You need to be at least 13 to use Scrollbook. If the law where you live sets a higher age, you need to meet that one.",
  ] },
  { h: "Your account", p: [
    "You can sign up with Apple, Google or your email. Keep access to that account safe: what happens under your account is your responsibility.",
    "While Scrollbook is a prototype, your account, reading and notes are kept in this browser only. Clearing your browser data removes them.",
  ] },
  { h: "Free and Plus", p: [
    `On the free plan you can read ${FREE_PER_DAY} full stories a day and browse every card. Scrollbook Plus removes that limit.`,
    `Plus costs ${PLUS_PRICE.month} a month or ${PLUS_PRICE.year} a year, after a 7-day free trial. You can cancel anytime, and you keep Plus until the end of the period you've paid for. Payments are handled by the app store or payment provider you subscribe through, under their terms.`,
    "In this prototype, Plus is a demo: no payment is taken.",
  ] },
  { h: "Stories and sources", p: [
    "Our stories are summaries we write from public sources, and we link those sources so you can check them. Names, logos, images and trademarks belong to their owners and appear only to tell the story.",
    "You may read and share links to our stories. Please don't copy, republish or sell our stories, or scrape the app.",
  ] },
  { h: "Ask this story", p: [
    "Ask answers questions using AI, drawing only on the story you're reading and its sources. AI can still get things wrong, so treat answers as a starting point and check the sources linked under each answer.",
  ] },
  { h: "Your highlights and comments", p: [
    "What you write is yours. You give us permission to store it and show it back to you, which we need to run the app. Don't post anything unlawful, hateful or that you don't have the right to share.",
  ] },
  { h: "Fair use of the app", p: [
    "Don't misuse Scrollbook: no attempts to break or overload it, get around the free limit by technical means, or access other people's accounts. We may suspend accounts that do.",
  ] },
  { h: "Ending", p: [
    "You can stop using Scrollbook at any time. We may change or stop parts of the service, and will tell you ahead of any change that takes away something you've paid for.",
  ] },
  { h: "Disclaimers", p: [
    "We work hard to get every story right, but Scrollbook is provided as it is, without guarantees. As far as the law allows, we aren't liable for indirect losses from using it. Nothing here limits rights you have under consumer law.",
  ] },
  { h: "Changes to these terms", p: [
    "If we change these terms in a way that matters, we'll tell you in the app before the change applies. Continuing to use Scrollbook after that means you accept the new terms.",
  ] },
  { h: "Contact", p: ["Questions about these terms: [support email to be added before launch]."] },
];

export default function TermsRoute() {
  return <LegalPage title="Terms of Service" updated="November 28, 2026" sections={SECTIONS} other={{ href: "/privacy", label: "Privacy Policy" }}
    summary="The short version: read and enjoy the stories, keep your account safe, don't copy or misuse the app, and remember that AI answers can be wrong." />;
}
