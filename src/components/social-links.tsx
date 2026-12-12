const links = [
  { href: "https://www.linkedin.com/in/daniel-petrushevskyi", label: "LinkedIn" },
  { href: "https://x.com/SeMmy_Trane", label: "X" },
  { href: "mailto:hello@semmy.dev", label: "Email" },
];

export function SocialLinks() {
  return (
    <div className="flex items-center gap-6">
      {links.map(({ href, label }) => (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="font-mono text-xs uppercase tracking-wider text-text-muted transition-all duration-150 hover:text-text-primary hover:drop-shadow-[0_0_4px_rgba(74,222,128,0.5)]"
        >
          {label}
        </a>
      ))}
    </div>
  );
}
