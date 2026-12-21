import { Blockquote, Button, Group, SimpleGrid, Text } from '@mantine/core';
import { IconMapPin, IconBolt, IconMail, IconBrandLinkedin } from '@tabler/icons-react';
import { InfoCard } from '../InfoCard';
import { PROFILE } from '../data/portfolio';

export default function About() {
  return (
    <>
      <div className="HeaderImage">
        <InfoCard
          picturePath={PROFILE.profileImage}
          name={PROFILE.legalName}
          role={PROFILE.headline}
          email={PROFILE.email}
        />
      </div>

      <div className="MetaRow">
        <span><IconMapPin size={18} stroke={1.75} /> {PROFILE.location}</span>
        <span className="Tag Tag-pop"><IconBolt size={16} stroke={2} /> {PROFILE.availability}</span>
      </div>

      <Blockquote p="md" my="lg">{PROFILE.heroSummary}</Blockquote>

      <Group gap="md" mb="xl">
        <Button component="a" href={`mailto:${PROFILE.email}`} leftSection={<IconMail size={20} />}>
          Get in Touch
        </Button>
        <Button component="a" href={PROFILE.linkedinUrl} target="_blank" rel="noreferrer"
          leftSection={<IconBrandLinkedin size={20} />}>
          LinkedIn
        </Button>
      </Group>

      <SimpleGrid cols={{ base: 1, xs: 2, md: 4 }} spacing="md">
        {PROFILE.proofPoints.map((p) => (
          <div key={p.label} className="ProofPoint vh-cut">
            <Text className="ProofValue">{p.value}</Text>
            <Text className="ProofLabel">{p.label}</Text>
            <Text size="sm" c="dimmed">{p.detail}</Text>
          </div>
        ))}
      </SimpleGrid>
    </>
  );
}
