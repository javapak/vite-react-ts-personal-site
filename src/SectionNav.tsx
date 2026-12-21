import { IconMenu2, IconX } from '@tabler/icons-react';
import { useEffect, useState } from 'react';

export type NavSection = { id: string; label: string };

// Sticky in-page nav. The current section is the last one whose top has
// scrolled past 35% of the viewport; at the page bottom, see below.
// On phones the links collapse behind a toggle that shows the current section.
export function SectionNav({ sections }: { sections: NavSection[] }) {
  const [current, setCurrent] = useState<string>();
  const [open, setOpen] = useState(false);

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

  useEffect(() => {
    if (!open) return;
    const close = (e: KeyboardEvent | PointerEvent) => {
      if (e instanceof KeyboardEvent ? e.key === 'Escape' : !(e.target as Element).closest('.SectionNav')) setOpen(false);
    };
    window.addEventListener('keydown', close);
    window.addEventListener('pointerdown', close);
    return () => {
      window.removeEventListener('keydown', close);
      window.removeEventListener('pointerdown', close);
    };
  }, [open]);

  const currentLabel = sections.find((s) => s.id === current)?.label ?? 'Sections';

  return (
    <nav className='SectionNav' aria-label='Sections' data-open={open || undefined}>
      <button type='button' className='SectionNavToggle' aria-expanded={open} aria-controls='section-links'
        onClick={() => setOpen((o) => !o)}>
        <span>{currentLabel}</span>
        {open ? <IconX size={22} /> : <IconMenu2 size={22} />}
        <span className='visually-hidden'>{open ? 'Close section menu' : 'Open section menu'}</span>
      </button>
      <div id='section-links' className='vh-nav'>
        {sections.map(({ id, label }) => (
          <a key={id} href={`#${id}`} aria-current={current === id ? 'location' : undefined}
            onClick={() => setOpen(false)}>
            {label}
          </a>
        ))}
      </div>
    </nav>
  );
}
