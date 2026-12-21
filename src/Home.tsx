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

                    <Group gap='sm' mt='lg'>
                        {LIVE_DEMOS.map((p) => (
                            <Button key={p.id} component='a' href={p.liveUrl} target='_blank' rel='noreferrer'
                                rightSection={<IconExternalLink size={18} />}>
                                {p.liveLabel ?? p.title}
                            </Button>
                        ))}
                    </Group>
                    <Group gap='lg' mt='md'>
                        <a className='vh-link' href={`mailto:${PROFILE.email}`}>Email</a>
                        <a className='vh-link' href={PROFILE.githubUrl} target='_blank' rel='noreferrer'>GitHub</a>
                        <a className='vh-link' href={PROFILE.linkedinUrl} target='_blank' rel='noreferrer'>LinkedIn</a>
                    </Group>
                </div>
                <div className='HeroMark vh-cut'>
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
