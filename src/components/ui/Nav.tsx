const links = ["about", "skills", "works", "contact"];

export function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b border-teal/15 bg-abyss">
      <nav aria-label="Main" className="column flex h-14 items-center justify-center">
        <ul className="flex gap-6 text-sm sm:gap-12 items-center">
          {links.map((l) => (
            <li key={l}>
              <a href={`#${l}`} className="capitalize text-mist hover:text-teal">{l}</a>
            </li>
          ))}
        </ul>
        <a href="/huynguyen-resume.pdf" download className="absolute left-2 rounded border border-teal/40 px-2 py-0.5 text-xs text-teal hover:bg-teal/10 sm:left-6 sm:px-3 sm:py-1 sm:text-sm">Resume</a>
      </nav>
    </header>
  );
}
