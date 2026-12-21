import { Blockquote, SimpleGrid, Text } from '@mantine/core';
import { IconMapPin } from '@tabler/icons-react';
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
      </div>

      <Blockquote p="md" my="lg">{PROFILE.heroSummary}</Blockquote>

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
