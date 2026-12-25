"use client";

import React from "react";
import Link from "next/link";

const SAME_SITE_HOSTS = new Set(["devopstrio.co.uk", "www.devopstrio.co.uk"]);

export function parseSafeUrl(rawUrl: string) {
  if (!rawUrl || typeof rawUrl !== "string") return null;
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;

  if ((trimmed.startsWith("/") && !trimmed.startsWith("//")) || trimmed.startsWith("#")) {
    return { href: trimmed, isInternalRoute: !trimmed.startsWith("#"), isSameSite: true };
  }

  if (/^(mailto|tel):/i.test(trimmed)) {
    return { href: trimmed, isInternalRoute: false, isSameSite: false };
  }

  const normalized = /^https?:\/\//i.test(trimmed)
    ? trimmed
    : /^[a-z0-9.-]+\.[a-z]{2,}(\/.*)?$/i.test(trimmed)
    ? `https://${trimmed}`
    : null;

  if (!normalized) return null;

  try {
    const parsed = new URL(normalized);
    const host = parsed.hostname.toLowerCase();
    const currentHost =
      typeof window !== "undefined" ? window.location.hostname.toLowerCase() : "";
    if (SAME_SITE_HOSTS.has(host) || (Boolean(currentHost) && host === currentHost)) {
      return {
        href: `${parsed.pathname}${parsed.search}${parsed.hash}` || "/",
        isInternalRoute: true,
        isSameSite: true,
      };
    }
    return { href: parsed.toString(), isInternalRoute: false, isSameSite: false };
  } catch {
    return null;
  }
}

const LINK_RE = /(\[[^\]]+\]\([^)]+\))/g;
const INLINE_RE = /(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`)/g;

function renderFormatted(text: string, prefix: string) {
  if (!text) return null;
  return text.split(INLINE_RE).map((seg, i) => {
    if (!seg) return null;
    const key = `${prefix}-${i}`;
    if (seg.startsWith("**") && seg.endsWith("**") && seg.length > 4) {
      return (
        <strong key={key} className="font-semibold text-white">
          {seg.slice(2, -2)}
        </strong>
      );
    }
    if (seg.startsWith("*") && seg.endsWith("*") && seg.length > 2) {
      return (
        <em key={key} className="italic">
          {seg.slice(1, -1)}
        </em>
      );
    }
    if (seg.startsWith("`") && seg.endsWith("`") && seg.length > 2) {
      return (
        <code
          key={key}
          className="px-1.5 py-0.5 mx-0.5 rounded bg-zinc-900 border border-zinc-800 text-rose-300 font-mono text-[0.9em]"
        >
          {seg.slice(1, -1)}
        </code>
      );
    }
    return <React.Fragment key={key}>{seg}</React.Fragment>;
  });
}

export function RichText({ text }: { text?: string | null }) {
  if (!text) return null;
  const parts = String(text).split(LINK_RE);

  return (
    <>
      {parts.map((part, idx) => {
        if (!part) return null;
        const m = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
        if (m) {
          const [, label, rawUrl] = m;
          const safe = parseSafeUrl(rawUrl);
          if (!safe) return <React.Fragment key={idx}>{label}</React.Fragment>;

          const cls =
            "text-rose-400 font-medium underline decoration-rose-500/40 underline-offset-4 hover:text-rose-300 hover:decoration-rose-400 transition-colors";

          if (safe.isInternalRoute) {
            return (
              <Link key={idx} href={safe.href} className={cls}>
                {renderFormatted(label, `l-${idx}`)}
              </Link>
            );
          }

          return (
            <a
              key={idx}
              href={safe.href}
              target={safe.isSameSite ? undefined : "_blank"}
              rel={safe.isSameSite ? undefined : "noopener noreferrer"}
              className={cls}
            >
              {renderFormatted(label, `l-${idx}`)}
            </a>
          );
        }

        return <React.Fragment key={idx}>{renderFormatted(part, `t-${idx}`)}</React.Fragment>;
      })}
    </>
  );
}
