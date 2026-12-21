import { Badge, Group, SimpleGrid, Text } from '@mantine/core';
import { SKILL_GROUPS } from '../data/portfolio';

export default function Skills() {
  return (
    <>
      <SimpleGrid cols={{ base: 1, md: 2 }} spacing="lg">
        {SKILL_GROUPS.map((g) => (
          <section key={g.title} className="SkillGroup vh-cut">
            <Text className="SkillTitle">{g.title}</Text>
            <Text size="sm" c="dimmed" mb="sm">{g.subtitle}</Text>
            <Group gap="xs">
              {g.skills.map((s) => (
                <Badge key={s.name} size="lg" className={`badge ${s.primary ? 'badge-ink' : 'badge-line'}`}>
                  {s.name}
                </Badge>
              ))}
            </Group>
          </section>
        ))}
      </SimpleGrid>
      <Group gap="xs" mt="md">
        <Badge size="sm" className="badge badge-ink">Core</Badge>
        <Badge size="sm" className="badge badge-line">Working knowledge</Badge>
      </Group>
    </>
  );
}
