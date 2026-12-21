export type VhVariant = 'rails' | 'dial' | 'grid' | 'tunnel' | 'gel';

// These two draw their shapes with child elements; the rest use pseudo-elements.
const NEEDS_SHAPES: VhVariant[] = ['tunnel', 'gel'];

export function VhBackground({ variant = 'rails' }: { variant?: VhVariant }) {
  return (
    <div className={`vh-bg vh-${variant}`} aria-hidden="true">
      {NEEDS_SHAPES.includes(variant) && Array.from({ length: 6 }, (_, i) => <i key={i} />)}
    </div>
  );
}
