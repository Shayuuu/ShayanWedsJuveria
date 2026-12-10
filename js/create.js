/* ==========================================================================
   Invite link generator — Shayan & Juveria Walima
   ========================================================================== */

(function () {
  "use strict";

  // Live invitation base URL (no trailing slash)
  const INVITE_BASE = "https://shayan-weds-juveria.vercel.app";

  // Set on <body data-side="groom|bride">
  const side = (document.body.dataset.side || "groom").toLowerCase();
  const isBrideSide = side === "bride";

  const coupleLabel = isBrideSide ? "Juveria & Shayan" : "Shayan & Juveria";
  const ceremonyLabel = isBrideSide ? "Wedding" : "Walima";
  const signedBy = isBrideSide
    ? "Sameera Mohd Zubair Shaikh"
    : "Iftekhar & Shahida";

  const form = document.getElementById("inviteForm");
  const guestName = document.getElementById("guestName");
  const result = document.getElementById("result");
  const inviteLink = document.getElementById("inviteLink");
  const inviteMessage = document.getElementById("inviteMessage");
  const whatsappShare = document.getElementById("whatsappShare");
  const previewLink = document.getElementById("previewLink");

  function cleanName(raw) {
    return String(raw || "")
      .trim()
      .replace(/\s+/g, " ")
      .slice(0, 60);
  }

  function buildInviteUrl(name) {
    const params = new URLSearchParams();
    params.set("to", name);
    if (isBrideSide) params.set("side", "bride");
    return `${INVITE_BASE}/?${params.toString()}`;
  }

  function buildMessage(name, url) {
    return [
      "Assalamu Alaikum 🤍",
      "",
      `Dear ${name},`,
      "",
      `With the blessings of Allah, we joyfully invite you to celebrate the ${ceremonyLabel} of ${coupleLabel}.`,
      "",
      "You are invited.",
      "",
      "Your presence and duas would make our celebration truly special.",
      "",
      "📅 Friday, 25th December 2026 · 7:30 PM",
      "📍 Najam Baug, Dongri, Mumbai",
      "",
      "Tap to open your personal invitation:",
      url,
      "",
      "With love,",
      signedBy,
    ].join("\n");
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = cleanName(guestName.value);
    if (!name) {
      guestName.focus();
      return;
    }

    const url = buildInviteUrl(name);
    const message = buildMessage(name, url);

    inviteLink.value = url;
    inviteMessage.value = message;
    previewLink.href = url;
    whatsappShare.href = `https://wa.me/?text=${encodeURIComponent(message)}`;

    result.hidden = false;
    result.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  async function copyFrom(id, button) {
    const el = document.getElementById(id);
    const text = el.value;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      el.focus();
      el.select();
      document.execCommand("copy");
    }
    const original = button.textContent;
    button.textContent = "Copied";
    button.classList.add("is-copied");
    setTimeout(() => {
      button.textContent = original;
      button.classList.remove("is-copied");
    }, 1600);
  }

  document.querySelectorAll(".btn-copy").forEach((btn) => {
    btn.addEventListener("click", () => copyFrom(btn.dataset.target, btn));
  });
})();
