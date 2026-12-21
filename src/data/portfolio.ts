export interface ArchitectureNode {
  label: string;
  sublabel: string;
  accent?: 'cyan' | 'emerald' | 'indigo' | 'amber';
}

export interface FlagshipProject {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  domain: string;
  summary: string;
  highlights: {
    label: string;
    detail: string;
  }[];
  pipeline: ArchitectureNode[];
  pipelineCaption: string;
  stack: string[];
  liveUrl?: string;
  liveLabel?: string;
  repoUrl: string;
  status: string;
}

export type ProjectCategory = 'All' | 'Tooling & Web' | 'Systems & Embedded' | 'Game Tech';

export interface SecondaryProject {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'All'>;
  language: string;
  summary: string;
  highlights: string[];
  stack: string[];
  repoUrl: string;
}

export interface ExperienceRole {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  badge?: string;
  summary: string;
  bullets: string[];
  technologies: string[];
}

export interface SkillGroup {
  title: string;
  subtitle: string;
  skills: {
    name: string;
    primary?: boolean;
  }[];
}

export const PROFILE = {
  displayName: 'Alex Pakis',
  legalName: 'James (Alex) Pakis',
  headline: 'Full-Stack & Systems Engineer',
  location: 'Memphis, TN · Open to Remote & Relocation',
  availability: 'Open to Full-Stack, Frontend & Developer Tooling Roles',
  email: 'alexpakis2@gmail.com',
  githubUrl: 'https://github.com/javapak',
  githubHandle: 'javapak',
  linkedinUrl: 'https://www.linkedin.com/in/jamespakis/',
  profileImage: '/profile.jpg',
  heroSummary:
    'Software engineer with two years of production experience building React, TypeScript, and GraphQL applications and VS Code extensions. Since then I have built and shipped my own tools end to end: a modeling language with a browser studio, a diagram editor rendered entirely on the GPU, and a real-time multiplayer game engine. I built these newer projects with substantial help from AI coding assistants, and I am upfront about it: I choose what to build, steer the work, and test it until it holds up in real use.',
  proofPoints: [
    {
      value: '2 Years',
      label: 'Production Engineering',
      detail: 'Promoted to Software Engineer II after 15 months',
    },
    {
      value: '2 Live Apps',
      label: 'Try Them Now',
      detail: 'Arbor Studio and WebGPU Flow run in your browser',
    },
    {
      value: 'UI → GPU',
      label: 'Full-Stack Range',
      detail: 'React and TypeScript through compilers, shaders, and Rust/WASM',
    },
    {
      value: 'B.S. CS',
      label: 'University of Memphis',
      detail: 'Graduated August 2022',
    },
  ],
};

export const HERO_BLUEPRINTS = [
  {
    id: 'arbor',
    tab: 'Arbor DSL',
    title: 'Zero-Eval Meta-Modeling Compiler Pipeline',
    description:
      'Hub-and-spoke IR decoupling Langium parsing from OCL expression interpretation, UML state machine simulation, and WebGPU rendering.',
    nodes: [
      { label: '.arbor Source', sublabel: 'Profiles & Models', accent: 'cyan' as const },
      { label: 'Langium AST', sublabel: 'Node + Web Worker LSP', accent: 'indigo' as const },
      { label: 'JSON IR', sublabel: 'Renderer-Neutral Hub', accent: 'emerald' as const },
      { label: 'Expr / State Sim', sublabel: 'Interpreted (No eval)', accent: 'amber' as const },
    ],
    metric: 'Runs in browser workers & VS Code under --disallow-code-generation-from-strings',
  },
  {
    id: 'webgpu',
    tab: 'WebGPU Flow',
    title: 'Raw WebGPU Instanced Diagram Pipeline',
    description:
      'Replaces DOM/SVG node graphs with a custom WGSL renderer, GPU compute outline tracing, and ELK auto-layout.',
    nodes: [
      { label: 'Quadtree + ELK', sublabel: 'Spatial Hit-Test & Layout', accent: 'cyan' as const },
      { label: 'GPU Compute', sublabel: 'SVG Silhouette March', accent: 'amber' as const },
      { label: 'Instanced SDFs', sublabel: 'WGSL Shapes + Glyph Atlas', accent: 'indigo' as const },
      { label: 'AA Passes', sublabel: 'MSAA / FXAA / SMAA', accent: 'emerald' as const },
    ],
    metric: '1 instanced draw call for nodes · 20 UML/ER edge markers · Unified touch & mouse',
  },
  {
    id: 'bsdueljs',
    tab: 'bsdueljs',
    title: '64-Tick Authoritative WebGPU Game Stack',
    description:
      'Dependency-free browser port of Blade Symphony duel mode loading native Source Engine binaries and shaders at runtime.',
    nodes: [
      { label: 'Source Assets', sublabel: '.bsp .mdl .vtf .phy .pcf', accent: 'amber' as const },
      { label: '64-Tick Server', sublabel: 'Authoritative Node + WS', accent: 'cyan' as const },
      { label: 'Combat Sim', sublabel: 'Bit-Identical to C++', accent: 'emerald' as const },
      { label: 'WebGPU Client', sublabel: 'Ported Source Shaders', accent: 'indigo' as const },
    ],
    metric: 'Verified across 20,000 differential combat tests + 18 automated sim/browser suites',
  },
];

export const FLAGSHIP_PROJECTS: FlagshipProject[] = [
  {
    id: 'arbor',
    index: '01',
    title: 'Arbor',
    subtitle: 'Meta-Modeling DSL, Compiler IR & State Machine Simulator',
    domain: 'Compilers · Developer Tooling · Full-Stack',
    status: 'Live Studio + VS Code Extension',
    summary:
      'A language and browser studio for defining your own modeling languages: write a model as text, see it as a live diagram, and run its state machines. Built on Langium, it runs in Node, in browser web workers, and in VS Code with no JVM required. Custom profiles carry UML-style semantics, OCL-style constraints, and executable state machines, all compiled to a single intermediate representation that every editor and renderer shares.',
    highlights: [
      {
        label: 'User expressions run safely, without eval',
        detail:
          'Built a custom interpreter (@arbor/expr) for invariants, derived values, guards, and actions, so user-written logic never reaches eval. This is enforced three ways: ESLint rules, a strict browser Content Security Policy, and CI tests under Node’s --disallow-code-generation-from-strings.',
      },
      {
        label: 'Text, diagram, and forms stay in sync',
        detail:
          'Shipped a CodeMirror web studio and a VS Code custom editor. Text stays the source of truth: edits made on the diagram are written back as precise text edits, and layout is kept in a separate sidecar file.',
      },
      {
        label: 'Models you can run',
        detail:
          'Implemented UML run-to-completion state machine semantics (@arbor/statemachine) with typed guards and effects, a virtual clock, an event trace, and live highlighting of the active state in the diagram.',
      },
    ],
    pipeline: [
      { label: '.arbor Text', sublabel: 'Generic M3/M2/M1', accent: 'cyan' },
      { label: 'Langium LSP', sublabel: 'Scoping & Diagnostics', accent: 'indigo' },
      { label: 'JSON IR', sublabel: '@arbor/ir Hub', accent: 'emerald' },
      { label: 'Studio & Sim', sublabel: 'WebGPU + Forms + RT', accent: 'amber' },
    ],
    pipelineCaption: 'Strict IR boundary: importers produce IR, emitters and renderers consume it.',
    stack: [
      'TypeScript',
      'Langium',
      'LSP',
      'React',
      'Mantine UI',
      'CodeMirror',
      'VS Code API',
      'JSON Schema',
      'Vitest',
    ],
    liveUrl: 'https://arbor.alexpakis.dev',
    liveLabel: 'Launch Arbor Studio',
    repoUrl: 'https://github.com/javapak/arbor',
  },
  {
    id: 'webgpu-flow',
    index: '02',
    title: 'WebGPU Flow',
    subtitle: 'GPU-Native Node & Edge Diagram Renderer',
    domain: 'WebGPU · Graphics Engineering · React',
    status: 'Live Interactive Demo',
    summary:
      'A diagram editor whose entire canvas (shapes, edges, arrowheads, labels, and grid) is drawn on the GPU with custom WebGPU and WGSL shaders instead of DOM or SVG elements, so large graphs stay smooth to pan, zoom, and edit.',
    highlights: [
      {
        label: 'Custom WebGPU & WGSL pipeline',
        detail:
          'Draws every node in a single instanced draw call using resolution-independent signed-distance shapes, batches edges with 20 UML and ER (crow’s-foot) markers, and renders crisp text from a glyph atlas with priority-based label decluttering.',
      },
      {
        label: 'GPU compute silhouette detection',
        detail:
          'Uses a WGSL compute shader to trace the real outline of each SVG node, so edges attach to the drawn shape rather than its rectangular bounding box.',
      },
      {
        label: 'Production-grade interaction & layout',
        detail:
          'Integrated ELK auto-layout (layered, tree, radial, force) with animated transitions, quadtree hit-testing, selectable anti-aliasing (MSAA, FXAA, SMAA, supersampling), and one gesture system for mouse, touch, and pen.',
      },
    ],
    pipeline: [
      { label: 'React / Zustand', sublabel: 'Declarative Graph State', accent: 'cyan' },
      { label: 'ELK + Quadtree', sublabel: 'Auto-Layout & Picking', accent: 'indigo' },
      { label: 'Compute Shader', sublabel: 'SVG Outline Detection', accent: 'amber' },
      { label: 'WGSL Instancing', sublabel: 'SDFs, Edges & Glyphs', accent: 'emerald' },
    ],
    pipelineCaption: 'No graphics libraries: built directly on the browser’s native WebGPU API.',
    stack: ['WebGPU', 'WGSL', 'TypeScript', 'React 19', 'ELK Layout', 'Zustand', 'Vite'],
    liveUrl: 'https://wgpu.alexpakis.dev/',
    liveLabel: 'Open WebGPU Demo',
    repoUrl: 'https://github.com/javapak/webgpu-flow',
  },
  {
    id: 'bsdueljs',
    index: '03',
    title: 'Blade Symphony Duel (bsdueljs)',
    subtitle: 'Dependency-Free 64-Tick WebGPU Game Engine Reimplementation',
    domain: 'Real-Time Networking · Shaders · Reverse Engineering',
    status: 'Open Source · P2P Demo on Request',
    summary:
      'A from-scratch, dependency-free reimplementation of Blade Symphony’s duel mode for the browser and Node.js. An authoritative 64-tick server runs combat, physics, and matchmaking for multiple arenas, while a WebGPU client loads the original Source Engine maps, characters, shaders, and particle effects directly. A hosted multiplayer demo is available for live walkthroughs on request.',
    highlights: [
      {
        label: 'Bit-identical differential combat verification',
        detail:
          'Matched the original game’s combat rules (block, parry, clash, combo scaling, damage) bit for bit against a native C++ reference across 20,000 randomized tests, backed by 18 automated headless-simulation and Playwright suites.',
      },
      {
        label: 'Custom Source Engine binary loaders & shaders',
        detail:
          'Includes parsers for the .bsp, .mdl, .vtf, .phy, and .pcf formats and ports Source’s world, character, and water shaders to WebGPU, with cascaded sun shadows and histogram auto-exposure.',
      },
      {
        label: 'Full multiplayer & physics systems',
        detail:
          'Built per-arena matchmaking queues, picture-in-picture spectator cameras, ragdoll and jiggle-bone physics, and WebSocket and peer-to-peer match networking.',
      },
    ],
    pipeline: [
      { label: 'Source Formats', sublabel: 'BSP / MDL / VTF / PCF', accent: 'amber' },
      { label: '64-Tick Sim', sublabel: 'Authoritative Physics', accent: 'cyan' },
      { label: 'Diff Test Suite', sublabel: '20k C++ Parity Checks', accent: 'emerald' },
      { label: 'WebGPU Renderer', sublabel: 'CSM + Ported Shaders', accent: 'indigo' },
    ],
    pipelineCaption: 'No runtime dependencies: reads the original game files directly.',
    stack: [
      'WebGPU',
      'Node.js',
      'WebSockets',
      'JavaScript',
      'WGSL',
      'Binary Parsers',
      'Playwright',
    ],
    repoUrl: 'https://github.com/javapak/bsdueljs',
  },
  {
    id: 'ruml-wasm',
    index: '04',
    title: 'ruml-wasm',
    subtitle: 'UML 2.5 Metamodel Generated to Rust & WebAssembly',
    domain: 'Rust · WebAssembly · Code Generation',
    status: 'Open Source',
    summary:
      'Generates strongly typed Rust from the official Eclipse UML 2.5 metamodel (org.eclipse.uml2.uml) and compiles it to WebAssembly, so standards-compliant UML modeling can run in the browser instead of requiring a Java runtime.',
    highlights: [
      {
        label: 'Metamodel-to-Rust code generation',
        detail:
          'Translates Ecore class definitions, inheritance hierarchies, and feature semantics into Rust types the compiler can check.',
      },
      {
        label: 'Browser-native UML semantics',
        detail:
          'Targets WebAssembly so TypeScript applications can validate, traverse, and edit models on the client.',
      },
    ],
    pipeline: [
      { label: 'Eclipse Ecore', sublabel: 'org.eclipse.uml2.uml', accent: 'amber' },
      { label: 'Code Generator', sublabel: 'Metamodel → Rust AST', accent: 'indigo' },
      { label: 'Rust Crate', sublabel: 'Typed UML 2.5 Core', accent: 'cyan' },
      { label: 'WASM Target', sublabel: 'Browser / TS Interop', accent: 'emerald' },
    ],
    pipelineCaption: 'Brings UML 2.5, previously tied to the JVM, to native and browser runtimes.',
    stack: ['Rust', 'WebAssembly', 'Eclipse EMF', 'UML 2.5', 'Code Generation'],
    repoUrl: 'https://github.com/javapak/ruml-wasm',
  },
];

export const SECONDARY_PROJECTS: SecondaryProject[] = [
  {
    id: 'sbox-source-asset-mount',
    title: 's&box Source Asset Mount',
    category: 'Game Tech',
    language: 'C#',
    summary:
      'Lets Facepunch’s s&box (Source 2 / .NET) load models and textures from original Source Engine games by decoding v49 .mdl and .vtf files.',
    highlights: [
      'Binary decoders for Source v49 models and textures',
      'Plugs into s&box’s own Sandbox.Mounting system',
    ],
    stack: ['C#', '.NET', 'Source Engine', 's&box'],
    repoUrl: 'https://github.com/javapak/sbox-source-asset-mount',
  },
  {
    id: 'eclipse-uml2-rest',
    title: 'Eclipse MDT UML2 REST API',
    category: 'Tooling & Web',
    language: 'Java',
    summary:
      'A Spring WebFlux service that exposes Eclipse UML2 modeling operations over HTTP, so browser-based tools can work with UML models.',
    highlights: [
      'Non-blocking, reactive endpoints',
      'Connects existing Eclipse EMF/UML2 models to modern web front ends',
    ],
    stack: ['Java', 'Spring WebFlux', 'Eclipse UML2', 'REST API'],
    repoUrl: 'https://github.com/javapak/Eclipse-MDT-UML2-REST-API',
  },
  {
    id: 'web-uml',
    title: 'web-uml',
    category: 'Tooling & Web',
    language: 'TypeScript',
    summary:
      'TypeScript types and JSON Schemas for the UML 2.5 metamodel, for use in browser and Node.js applications.',
    highlights: [
      'Strict TypeScript interfaces that mirror UML 2.5',
      'JSON Schemas ready for validation and form generation',
    ],
    stack: ['TypeScript', 'JSON Schema', 'UML 2.5'],
    repoUrl: 'https://github.com/javapak/web-uml',
  },
  {
    id: 'stm32-fast-gcc',
    title: 'stm32-fast-gcc',
    category: 'Systems & Embedded',
    language: 'C',
    summary:
      'Bare-metal firmware for an STM32H723 microcontroller that turns it into a 1000 Hz GameCube controller USB adapter for low-latency competitive play in Slippi.',
    highlights: [
      'Deterministic 1000 Hz controller polling loop',
      'Direct peripheral and USB HID timing control',
    ],
    stack: ['C', 'STM32H7', 'Embedded Firmware', 'USB'],
    repoUrl: 'https://github.com/javapak/stm32-fast-gcc',
  },
  {
    id: 'pywinmeter',
    title: 'Pywinmeter',
    category: 'Systems & Embedded',
    language: 'Python',
    summary:
      'A Windows desktop mixer and equalizer with per-app volume control, built on Windows Core Audio (WASAPI) using the MVVM pattern.',
    highlights: [
      'Controls audio sessions, endpoints, and devices directly',
      'Detects EqualizerAPO and edits its EQ bands live',
    ],
    stack: ['Python', 'Windows WASAPI', 'EqualizerAPO', 'MVVM'],
    repoUrl: 'https://github.com/javapak/pywinmeter',
  },
];

export const EXPERIENCE: ExperienceRole[] = [
  {
    id: 'independent-systems',
    role: 'Independent Software Engineer',
    company: 'Self-Directed Open-Source Projects',
    period: 'Nov 2024 – Present',
    location: 'Memphis, TN',
    badge: 'Current',
    summary:
      'Building and deploying my own projects in browser graphics, language tooling, and developer tools, from first idea through testing to a public release. I work with AI coding assistants throughout, directing the work and verifying the results with automated tests and hands-on use.',
    bullets: [
      'Built and shipped Arbor, a modeling language with a web studio, a VS Code extension, a safe expression interpreter, and a state machine simulator, live at arbor.alexpakis.dev.',
      'Built WebGPU Flow, a diagram editor rendered entirely with custom WebGPU and WGSL shaders, live at wgpu.alexpakis.dev.',
      'Rebuilt Blade Symphony’s duel mode as a dependency-free 64-tick Node.js server and WebGPU client, verified against the original C++ combat code with 20,000 randomized tests.',
      'Generated a Rust/WebAssembly version of the Eclipse UML 2.5 metamodel (ruml-wasm) and wrote a C# asset loader that brings Source Engine content into s&box.',
    ],
    technologies: ['TypeScript', 'WebGPU', 'WGSL', 'React 19', 'Langium', 'Rust', 'WASM', 'C#', 'AI Coding Assistants'],
  },
  {
    id: 'technergetics-swe2',
    role: 'Software Engineer II',
    company: 'Technergetics, LLC',
    period: 'Jan 2024 – Oct 2024',
    location: 'Remote',
    badge: 'Promoted',
    summary:
      'Promoted from Junior Software Engineer after 15 months. Worked on production web applications and continued building my proof-of-concept modeling tool for VS Code.',
    bullets: [
      'Developed and maintained production full-stack web applications with React, TypeScript, and Apollo GraphQL.',
      'Built new UI components from scratch, with unit and integration tests in Jest and React Testing Library.',
      'Continued developing, with minimal guidance, the proof-of-concept VS Code modeling extension I started as a Junior Engineer. It used the TypeScript Compiler API to turn ordinary TypeScript interfaces into a modeling language, generating validation schemas, property forms, and interactive node-graph views from them automatically.',
    ],
    technologies: [
      'React',
      'TypeScript',
      'Apollo GraphQL',
      'TS Compiler API',
      'VS Code Extension API',
      'Jest',
      'React Testing Library',
    ],
  },
  {
    id: 'technergetics-jr',
    role: 'Junior Software Engineer',
    company: 'Technergetics, LLC',
    period: 'Oct 2022 – Jan 2024',
    location: 'Remote',
    summary:
      'Built code generators and IDE extensions for systems engineering teams.',
    bullets: [
      'Wrote model-to-text and model-to-model transformations in Xtend and Xtext that turned Sparx Enterprise Architect models into working Python code, connected through the Yakindu EA Bridge.',
      'Independently started a proof-of-concept VS Code modeling extension: a WebView-based custom editor that let engineers create systems models by drag and drop without leaving their IDE.',
    ],
    technologies: ['Xtend', 'Xtext', 'Java', 'Python', 'Sparx EA', 'UML/XMI', 'VS Code API'],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: 'Full-Stack & Frontend',
    subtitle: 'Production web apps & state architecture',
    skills: [
      { name: 'TypeScript', primary: true },
      { name: 'React 19', primary: true },
      { name: 'JavaScript', primary: true },
      { name: 'Node.js', primary: true },
      { name: 'Apollo GraphQL', primary: true },
      { name: 'Vite' },
      { name: 'Mantine UI' },
      { name: 'Zustand' },
      { name: 'Jest & React Testing Library' },
      { name: 'Vitest' },
      { name: 'Playwright' },
      { name: 'WebSockets' },
    ],
  },
  {
    title: 'Graphics & Real-Time',
    subtitle: 'GPU pipelines, shaders & spatial math',
    skills: [
      { name: 'WebGPU', primary: true },
      { name: 'WGSL Shaders', primary: true },
      { name: 'SDF Rendering', primary: true },
      { name: 'GPU Compute', primary: true },
      { name: 'Instanced Rendering' },
      { name: 'ELK Graph Layout' },
      { name: 'Spatial Indexing' },
      { name: 'Binary Asset Parsing' },
    ],
  },
  {
    title: 'Compilers & Dev Tooling',
    subtitle: 'DSLs, static analysis & IDE extensions',
    skills: [
      { name: 'Langium', primary: true },
      { name: 'LSP (Node & Worker)', primary: true },
      { name: 'TS Compiler API', primary: true },
      { name: 'VS Code Extensions', primary: true },
      { name: 'AI-Assisted Development', primary: true },
      { name: 'AST / IR Design' },
      { name: 'Custom Interpreters' },
      { name: 'Xtext & Xtend' },
      { name: 'JSON Schema' },
      { name: 'UML 2.5 / EMF' },
    ],
  },
  {
    title: 'Systems & Backend',
    subtitle: 'Native performance, APIs & firmware',
    skills: [
      { name: 'Rust', primary: true },
      { name: 'WebAssembly', primary: true },
      { name: 'Java', primary: true },
      { name: 'Python', primary: true },
      { name: 'C# / .NET' },
      { name: 'Spring WebFlux' },
      { name: 'C / Embedded (STM32)' },
      { name: 'Windows WASAPI' },
      { name: 'REST APIs' },
      { name: 'Git' },
    ],
  },
];

export const EDUCATION = {
  school: 'University of Memphis',
  degree: 'Bachelor of Science in Computer Science',
  graduated: 'August 2022',
  location: 'Memphis, TN',
  highlights: [
    'Design & Analysis of Algorithms',
    'Operating Systems',
    'Programming Languages',
    'Computer Architecture',
    'Database Process & Design',
    'Models of Computation',
    'Software Engineering',
    'Artificial Intelligence',
  ],
};
