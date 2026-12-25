import { memo } from "react";
import { IconBrandLine, IconBrandMessenger } from "@tabler/icons-react";
import { LINE_URL, MESSENGER_URL } from "@/config/site.js";

const LINKS = [
  { url: LINE_URL, label: "LINE", Icon: IconBrandLine, color: "text-[#06a04a]" },
  { url: MESSENGER_URL, label: "Messenger", Icon: IconBrandMessenger, color: "text-[#0866ff]" },
];

function ContactButton({ url, label, Icon, color }) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="flex min-h-12 items-center justify-center gap-2 rounded-xl border border-black/15 bg-white text-sm font-medium transition hover:bg-stone-50 focus-visible:outline-2 focus-visible:outline-brand dark:border-white/15 dark:bg-night-card dark:hover:bg-white/5"
    >
      <Icon size={20} className={color} aria-hidden="true" />
      {label}
    </a>
  );
}

function ContactCard() {
  const links = LINKS.filter((link) => link.url);
  if (links.length === 0) return null;
  return (
    <section className="lg:rounded-3xl lg:border lg:border-black/5 lg:bg-white lg:p-6 lg:dark:border-white/5 lg:dark:bg-night-card">
      <div className="hidden lg:block">
        <h2 className="font-display text-lg font-medium">Want to exchange?</h2>
        <p className="mb-4 mt-1 text-sm text-stone-500 dark:text-stone-400">Message us, we reply fast.</p>
      </div>
      <div className={`grid gap-2 ${links.length > 1 ? "grid-cols-2" : "grid-cols-1"}`}>
        {links.map((link) => (
          <ContactButton key={link.label} {...link} />
        ))}
      </div>
    </section>
  );
}

export default memo(ContactCard);
