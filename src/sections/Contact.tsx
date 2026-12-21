import { Button, Group, Text } from '@mantine/core';
import { IconBrandGithub, IconBrandLinkedin, IconMail } from '@tabler/icons-react';
import { PROFILE } from '../data/portfolio';

export default function Contact() {
  return (
    <>
      <Text ta="center" fw={600}>{PROFILE.availability}</Text>
      <Text ta="center" c="dimmed" size="sm">{PROFILE.location}</Text>
      <Group justify="center" gap="xl" mt="lg">
        <Button leftSection={<IconBrandLinkedin size={20} />} component="a"
          href={PROFILE.linkedinUrl} target="_blank" rel="noreferrer">
          LinkedIn
        </Button>
        <Button leftSection={<IconBrandGithub size={20} />} component="a"
          href={PROFILE.githubUrl} target="_blank" rel="noreferrer">
          GitHub
        </Button>
        <Button leftSection={<IconMail size={20} />} component="a" href={`mailto:${PROFILE.email}`}>
          Email
        </Button>
      </Group>
    </>
  );
}
