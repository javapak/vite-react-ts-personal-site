import { Badge, Button, Group, List, SimpleGrid, Text, Title } from '@mantine/core';
import { IconExternalLink } from '@tabler/icons-react';
import { useState } from 'react';
import {
  FLAGSHIP_PROJECTS,
  SECONDARY_PROJECTS,
  PROFILE,
  type FlagshipProject,
  type ProjectCategory,
  type SecondaryProject,
} from '../data/portfolio';
import GithubProjectCards, { SVGComponent } from '../GithubProjectCards';
import { Pipeline } from './Pipeline';

const CATEGORIES: ProjectCategory[] = ['All', 'Tooling & Web', 'Systems & Embedded', 'Game Tech'];

function Flagship({ p }: { p: FlagshipProject }) {
  return (
    <article className="Flagship vh-cut">
      <div className="FlagshipHead">
        <span className="FlagshipIndex">{p.index}</span>
        <div>
          <Text className="Eyebrow">{p.domain}</Text>
          <Title order={3} className="FlagshipTitle">{p.title}</Title>
          <Text fw={600}>{p.subtitle}</Text>
        </div>
        <span className="Tag">{p.status}</span>
      </div>

      <Text mt="md" maw="78ch">{p.summary}</Text>

      <Pipeline nodes={p.pipeline} caption={p.pipelineCaption} />

      <ul className="Highlights">
        {p.highlights.map((h) => (
          <li key={h.label}>
            <strong>{h.label}</strong>
            <span>{h.detail}</span>
          </li>
        ))}
      </ul>

      <Group gap="xs" mt="md">
        {p.stack.map((s) => (
          <Badge key={s} size="lg" className="badge badge-base">{s}</Badge>
        ))}
      </Group>

      <Group gap="lg" mt="lg">
        {p.liveUrl && (
          <Button component="a" href={p.liveUrl} target="_blank" rel="noreferrer"
            rightSection={<IconExternalLink size={18} />}>
            {p.liveLabel ?? 'Live demo'}
          </Button>
        )}
        <a className="vh-link" href={p.repoUrl} target="_blank" rel="noreferrer">
          View source on GitHub
        </a>
      </Group>
    </article>
  );
}

function Secondary({ p }: { p: SecondaryProject }) {
  return (
    <a className="vh-card GithubCard" href={p.repoUrl} target="_blank" rel="noreferrer">
      <div className="GithubCardLogoTitle">
        <SVGComponent />
        <Text className="GithubCardTitle">{p.title}</Text>
      </div>
      <Text size="sm" fw={600}>{p.language} · {p.category}</Text>
      <Text className="GithubCardDescription">{p.summary}</Text>
      <List size="sm" spacing={2}>
        {p.highlights.map((h) => <List.Item key={h}>{h}</List.Item>)}
      </List>
      <Text size="sm" mt="xs">{p.stack.join(' · ')}</Text>
    </a>
  );
}

export default function Projects() {
  const [category, setCategory] = useState<ProjectCategory>('All');
  // The GitHub listing costs an API call, so it only loads when asked for.
  const [showRepos, setShowRepos] = useState(false);
  const shown = SECONDARY_PROJECTS.filter((p) => category === 'All' || p.category === category);

  return (
    <>
      <div className="FlagshipList">
        {FLAGSHIP_PROJECTS.map((p) => <Flagship key={p.id} p={p} />)}
      </div>

      <Title order={3} className="SubTitle">More Projects</Title>
      <div className="Filter" role="group" aria-label="Filter projects by category">
        {CATEGORIES.map((c) => (
          <button key={c} type="button" aria-pressed={category === c} onClick={() => setCategory(c)}>
            {c}
          </button>
        ))}
      </div>
      <SimpleGrid cols={{ base: 1, sm: 2, lg: 3 }} spacing="lg" mt="lg">
        {shown.map((p) => <Secondary key={p.id} p={p} />)}
      </SimpleGrid>

      <Title order={3} className="SubTitle">All Repositories</Title>
      {showRepos ? (
        <GithubProjectCards username={PROFILE.githubHandle} />
      ) : (
        <Group gap="lg">
          <Button onClick={() => setShowRepos(true)}>Load from GitHub</Button>
          <a className="vh-link" href={PROFILE.githubUrl} target="_blank" rel="noreferrer">
            github.com/{PROFILE.githubHandle}
          </a>
        </Group>
      )}
    </>
  );
}
