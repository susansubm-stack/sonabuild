"use client";

import { useEffect, useId, useRef, useState } from "react";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden
      className={className}
      fill="currentColor"
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

function WeChatIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden
      className={className}
      fill="currentColor"
    >
      <path d="M8.691 2.188C3.891 2.188 0 5.476 0 9.53c0 2.212 1.17 4.203 3.002 5.55a.59.59 0 01.213.665l-.39 1.48c-.019.07-.048.141-.048.213 0 .163.13.295.29.295a.326.326 0 00.167-.054l1.903-1.114a.864.864 0 01.717-.098 10.16 10.16 0 002.837.403c.276 0 .543-.027.811-.05-.857-2.578.157-4.934 1.942-6.515 2.01-1.78 4.927-2.387 7.579-1.687.492-3.75-3.192-6.43-7.332-6.43zM5.785 5.991c.642 0 1.162.529 1.162 1.18a1.17 1.17 0 01-1.162 1.178A1.17 1.17 0 014.623 7.17c0-.651.52-1.18 1.162-1.18zm5.813 0c.642 0 1.162.529 1.162 1.18a1.17 1.17 0 01-1.162 1.178 1.17 1.17 0 01-1.162-1.178c0-.651.52-1.18 1.162-1.18zm5.34 2.867c-1.797-.052-3.746.512-5.28 1.864-1.72 1.517-2.297 3.825-1.466 5.852.916 2.236 3.208 3.638 5.759 3.638.172 0 .346-.01.518-.02a7.78 7.78 0 002.164-.308.662.662 0 01.548.075l1.454.85a.25.25 0 00.128.042c.123 0 .222-.1.222-.226 0-.055-.022-.108-.037-.162l-.298-1.13a.45.45 0 01.163-.508C22.166 17.4 24 15.888 24 13.907c0-2.66-2.48-4.822-5.062-4.95zm-2.55 3.011c.49 0 .888.405.888.903a.896.896 0 01-.888.902.896.896 0 01-.888-.902c0-.498.398-.903.888-.903zm4.137 0c.49 0 .888.405.888.903a.896.896 0 01-.888.902.896.896 0 01-.888-.902c0-.498.398-.903.888-.903z" />
    </svg>
  );
}

export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [wechatOpen, setWechatOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const panelId = useId();
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setWechatOpen(false);
        setOpen(false);
      }
    }
    function onPointer(event: MouseEvent) {
      if (!rootRef.current?.contains(event.target as Node)) {
        setWechatOpen(false);
      }
    }
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onPointer);
    };
  }, []);

  async function copyWeChatId() {
    try {
      await navigator.clipboard.writeText(site.wechatId);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  const qrSrc = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(
    site.wechatId,
  )}`;

  return (
    <div
      ref={rootRef}
      className="pointer-events-none fixed right-4 bottom-4 z-50 flex flex-col items-end gap-3 md:right-6 md:bottom-6"
    >
      {wechatOpen ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby={`${panelId}-wechat-title`}
          className="pointer-events-auto w-[min(100vw-2rem,20rem)] overflow-hidden rounded-sm border border-border/80 bg-mist shadow-lg"
        >
          <div className="flex items-center justify-between bg-[#07c160] px-4 py-3 text-white">
            <p id={`${panelId}-wechat-title`} className="text-sm font-medium">
              WeChat chat
            </p>
            <button
              type="button"
              onClick={() => setWechatOpen(false)}
              className="rounded-sm px-2 py-1 text-xs text-white/90 hover:bg-white/15"
              aria-label="Close WeChat panel"
            >
              Close
            </button>
          </div>
          <div className="space-y-4 p-4 text-sm text-foreground">
            <p className="text-muted-foreground">
              Scan the code in WeChat, or search this ID and message{" "}
              {site.formalName} ({site.name}) / {site.companyLegalName}.
            </p>
            <div className="mx-auto flex size-44 items-center justify-center border border-border/70 bg-white p-2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={qrSrc}
                alt={`WeChat ID QR for ${site.wechatDisplay}`}
                width={176}
                height={176}
                className="size-full object-contain"
              />
            </div>
            <div className="flex items-center gap-2">
              <code className="flex-1 truncate rounded-sm bg-background px-3 py-2 text-center text-base tracking-wide">
                {site.wechatDisplay}
              </code>
              <button
                type="button"
                onClick={copyWeChatId}
                className="shrink-0 rounded-sm bg-[#07c160] px-3 py-2 text-xs font-medium text-white hover:bg-[#06ad56]"
              >
                {copied ? "Copied" : "Copy ID"}
              </button>
            </div>
            <ol className="list-decimal space-y-1 pl-4 text-xs text-muted-foreground">
              <li>Open WeChat → Add contacts</li>
              <li>Search the ID above (or scan QR)</li>
              <li>Send your project city and stone needs</li>
            </ol>
          </div>
        </div>
      ) : null}

      {open ? (
        <div
          id={panelId}
          className="pointer-events-auto flex w-[min(100vw-2rem,16rem)] flex-col gap-2"
        >
          <a
            href={site.whatsappChat}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-3 rounded-sm bg-[#25d366] px-4 py-3 text-sm font-medium text-white shadow-md transition hover:bg-[#1ebe57]"
          >
            <WhatsAppIcon className="size-5 shrink-0" />
            <span className="leading-tight">
              WhatsApp
              <span className="mt-0.5 block text-xs font-normal text-white/90">
                Instant chat · {site.whatsappDisplay}
              </span>
            </span>
          </a>
          <button
            type="button"
            onClick={() => setWechatOpen((value) => !value)}
            className="flex items-center gap-3 rounded-sm bg-[#07c160] px-4 py-3 text-left text-sm font-medium text-white shadow-md transition hover:bg-[#06ad56]"
          >
            <WeChatIcon className="size-5 shrink-0" />
            <span className="leading-tight">
              WeChat
              <span className="mt-0.5 block text-xs font-normal text-white/90">
                ID {site.wechatDisplay}
              </span>
            </span>
          </button>
        </div>
      ) : null}

      <button
        type="button"
        id="chat-widget-toggle"
        data-chat-widget-toggle
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => {
          setOpen((value) => !value);
          if (open) setWechatOpen(false);
        }}
        className={cn(
          "pointer-events-auto flex size-14 items-center justify-center rounded-full bg-ink text-mist shadow-lg transition hover:scale-105",
          open && "ring-2 ring-bronze/50",
        )}
      >
        <span className="sr-only">
          {open ? "Close chat options" : "Open WhatsApp and WeChat chat"}
        </span>
        {open ? (
          <span aria-hidden className="text-2xl leading-none">
            ×
          </span>
        ) : (
          <span className="relative flex size-6 items-center justify-center">
            <WhatsAppIcon className="absolute size-5 -translate-x-1.5 -translate-y-1 opacity-90" />
            <WeChatIcon className="absolute size-5 translate-x-1.5 translate-y-1 text-[#07c160]" />
          </span>
        )}
      </button>
    </div>
  );
}
