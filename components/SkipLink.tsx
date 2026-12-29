"use client";

export default function SkipLink({ label }: { label: string }) {
  return (
    <a
      href="#main"
      className="skip-link"
      onClick={(event) => {
        const main = document.getElementById("main");
        if (!main) return;
        // A native hash entry can make Next.js reload the form when going Back.
        event.preventDefault();
        main.focus();
      }}
    >
      {label}
    </a>
  );
}
