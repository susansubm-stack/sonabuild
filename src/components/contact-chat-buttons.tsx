"use client";

import { site } from "@/lib/site";

/** Opens the global ChatWidget FAB so WeChat QR / WhatsApp options appear. */
function openChatWidget() {
  const toggle = document.querySelector<HTMLButtonElement>(
    "[data-chat-widget-toggle]",
  );
  if (!toggle) return;
  if (toggle.getAttribute("aria-expanded") !== "true") toggle.click();
}

export function ContactChatButtons({
  tone = "dark",
}: {
  tone?: "dark" | "light";
}) {
  const labelClass =
    tone === "dark" ? "text-white" : "text-white";

  return (
    <div className="flex flex-wrap gap-3">
      <a
        href={site.whatsappChat}
        target="_blank"
        rel="noreferrer"
        className={`inline-flex h-11 items-center gap-2 rounded-sm bg-[#25d366] px-4 text-sm font-medium hover:bg-[#1ebe57] ${labelClass}`}
      >
        WhatsApp chat
      </a>
      <button
        type="button"
        onClick={openChatWidget}
        className={`inline-flex h-11 items-center gap-2 rounded-sm bg-[#07c160] px-4 text-sm font-medium hover:bg-[#06ad56] ${labelClass}`}
      >
        WeChat · {site.wechatDisplay}
      </button>
    </div>
  );
}
