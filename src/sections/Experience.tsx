import { Badge, Group, List, Text, Title } from '@mantine/core';
import { EXPERIENCE } from '../data/portfolio';

export default function Experience() {
  return (
    <ol className="Timeline">
      {EXPERIENCE.map((r) => (
        <li key={r.id} className="Role">
          <div className="RoleHead">
            <Title order={3} className="RoleTitle">{r.role}</Title>
            {r.badge && <span className="Tag">{r.badge}</span>}
          </div>
          <Text className="RoleMeta">
            {r.company} · {r.period} · {r.location}
          </Text>
          <Text mt="sm">{r.summary}</Text>
          <List spacing="xs" mt="sm">
            {r.bullets.map((b) => <List.Item key={b}>{b}</List.Item>)}
          </List>
          <Group gap="xs" mt="md">
            {r.technologies.map((t) => (
              <Badge key={t} size="lg" className="badge badge-line">{t}</Badge>
            ))}
          </Group>
        </li>
      ))}
    </ol>
  );
}
