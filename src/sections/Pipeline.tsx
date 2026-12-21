import type { ArchitectureNode } from '../data/portfolio';

// A row of chevron plates showing how data moves through a project.
export function Pipeline({ nodes, caption }: { nodes: ArchitectureNode[]; caption?: string }) {
  return (
    <figure className="Pipeline">
      <ol>
        {nodes.map((node, i) => (
          <li key={node.label} className={`PipeStep pipe-${node.accent ?? 'cyan'}`}>
            <span className="PipeNum">{String(i + 1).padStart(2, '0')}</span>
            <span className="PipeLabel">{node.label}</span>
            <span className="PipeSub">{node.sublabel}</span>
          </li>
        ))}
      </ol>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}
