import { Button, Group, Text, Title } from '@mantine/core';
import { IconExternalLink } from '@tabler/icons-react';
import type { ComponentType } from 'react';
import { Logo } from './vectorheart/Logo';
import { FLAGSHIP_PROJECTS, PROFILE } from './data/portfolio';
import { SectionNav } from './SectionNav';
import About from './sections/About';
import Experience from './sections/Experience';
import Projects from './sections/Projects';
import Skills from './sections/Skills';
import Education from './sections/Education';
import Contact from './sections/Contact';
import { VhBackground } from './vectorheart/VhBackground';

// Section content lives in src/data/portfolio.ts; these components only lay it out.
const SECTIONS: { id: string; label: string; Section: ComponentType }[] = [
  { id: 'about', label: 'About', Section: About },
  { id: 'projects', label: 'Projects', Section: Projects },
  { id: 'experience', label: 'Experience', Section: Experience },
  { id: 'skills', label: 'Skills', Section: Skills },
  { id: 'education', label: 'Education', Section: Education },
  { id: 'contact', label: 'Contact', Section: Contact },
];

const LIVE_DEMOS = FLAGSHIP_PROJECTS.filter((p) => p.liveUrl);

export default function Home() {
    return (
        <div className='HomeDiv'>
            <header className='Hero'>
                <div className='HeroName vh-cut'>
                    <Text className='Eyebrow'>{PROFILE.headline}</Text>
                    <Title order={1}>{PROFILE.displayName}</Title>
                    <Text fw={600} mt='sm'>{PROFILE.availability}</Text>

                </div>
                <div className='HeroMark vh-cut'>
                    <VhBackground variant='rails'/>
                    <Logo className='HeroLogo craft' />
                </div>
            </header>

            <SectionNav sections={SECTIONS} />

            <main>
                {SECTIONS.map(({ id, label, Section }) => (
                    <section key={id} id={id} className='PageSection vh-cut' aria-labelledby={`${id}-title`}>
                        <Title order={2} id={`${id}-title`} className='SectionTitle'>{label}</Title>
                        <Section />
                    </section>
                ))}
            </main>
        </div>
    );
}
