"use client";

import dynamic from "next/dynamic";

// Interaction-only layers: none of these affect first paint, so they load after hydration
// and stay out of the critical JS path.
const CommandPalette = dynamic(() => import("../ui/CommandPalette").then((m) => m.CommandPalette), { ssr: false });
const Cursor = dynamic(() => import("../ui/Cursor").then((m) => m.Cursor), { ssr: false });
const Toast = dynamic(() => import("../ui/Toast").then((m) => m.Toast), { ssr: false });
const SmoothScroll = dynamic(() => import("./SmoothScroll").then((m) => m.SmoothScroll), { ssr: false });

export function ClientExtras() {
  return (
    <>
      <CommandPalette />
      <Toast />
      <Cursor />
      <SmoothScroll />
    </>
  );
}
