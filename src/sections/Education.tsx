import { Badge, Group, Text, Title } from '@mantine/core';
import { EDUCATION } from '../data/portfolio';

export default function Education() {
  return (
    <>
      <Title order={3} className="RoleTitle">{EDUCATION.degree}</Title>
      <Text className="RoleMeta">
        {EDUCATION.school} · Graduated {EDUCATION.graduated} · {EDUCATION.location}
      </Text>
      <Text fw={600} mt="lg" mb="xs">Relevant Coursework</Text>
      <Group gap="xs">
        {EDUCATION.highlights.map((h) => (
          <Badge key={h} size="lg" className="badge badge-line">{h}</Badge>
        ))}
      </Group>
    </>
  );
}
