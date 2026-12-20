"use client";

export default function CookieSettingsButton() {
  return (
    <button
      type="button"
      onClick={() => {
        window.dispatchEvent(new CustomEvent("headcanonspace:open-cookie-settings"));
      }}
      className="text-sm hover:text-white transition-colors cursor-pointer text-left"
    >
      Cookie settings
    </button>
  );
}
