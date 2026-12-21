import { useEffect, useState } from 'react';

export type NavSection = { id: string; label: string };

// Sticky in-page nav. The current section is the last one whose top has
// scrolled past 35% of the viewport; at the page bottom, see below.
export function SectionNav({ sections }: { sections: NavSection[] }) {
  const [current, setCurrent] = useState<string>();

  useEffect(() => {
    const update = () => {
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      let active: string | undefined;
      for (const { id } of sections) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.35) active = id;
      }
      if (atBottom) {
        // Short trailing sections can't reach the trigger line, so prefer the
        // one just jumped to if it's on screen.
        const target = document.getElementById(location.hash.slice(1));
        const visible = target && target.getBoundingClientRect().top < window.innerHeight;
        active = visible && sections.some((s) => s.id === target.id) ? target.id : sections[sections.length - 1]?.id;
      }
      setCurrent(active);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    window.addEventListener('hashchange', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
      window.removeEventListener('hashchange', update);
    };
  }, [sections]);

  // On narrow screens the nav scrolls sideways; keep the current link in view.
  useEffect(() => {
    if (!current) return;
    const link = document.querySelector<HTMLElement>(`.SectionNav a[href="#${current}"]`);
    link?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  }, [current]);

  return (
    <nav className='SectionNav' aria-label='Sections'>
      <div className='vh-nav'>
        {sections.map(({ id, label }) => (
          <a key={id} href={`#${id}`} aria-current={current === id ? 'location' : undefined}>
            {label}
          </a>
        ))}
      </div>
    </nav>
  );
}
