import type { Metadata } from "next";
import SettingsPage from "@/components/scrollbook/SettingsPage";

export const metadata: Metadata = { title: "Settings | Scrollbook" };

export default function SettingsRoute() { return <SettingsPage />; }
