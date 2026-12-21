import { Text, Title } from '@mantine/core';
import ContentAccordion from './ContentAccordion';
import { Logo } from './vectorheart/Logo';
import { PROFILE } from './data/portfolio';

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
                    <Logo className='HeroLogo craft' />
                </div>
            </header>

            <ContentAccordion />
        </div>
    );
}
