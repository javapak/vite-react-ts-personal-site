import { Accordion } from '@mantine/core';
import type { ComponentType } from 'react';
import About from './sections/About';
import Experience from './sections/Experience';
import Projects from './sections/Projects';
import Skills from './sections/Skills';
import Education from './sections/Education';
import Contact from './sections/Contact';

// Section content lives in src/data/portfolio.ts; these components only lay it out.
const SECTIONS: { value: string; Section: ComponentType }[] = [
  { value: 'About', Section: About },
  { value: 'Experience', Section: Experience },
  { value: 'Projects', Section: Projects },
  { value: 'Skills', Section: Skills },
  { value: 'Education', Section: Education },
  { value: 'Contact', Section: Contact },
];

export default function ContentAccordion() {
  return (
    <div className='AccordionParent'>
      <Accordion defaultValue="About">
        {SECTIONS.map(({ value, Section }) => (
          <Accordion.Item key={value} value={value}>
            <Accordion.Control>{value}</Accordion.Control>
            <Accordion.Panel className='AccordionPanel'>
              <Section />
            </Accordion.Panel>
          </Accordion.Item>
        ))}
      </Accordion>
    </div>
  );
}
