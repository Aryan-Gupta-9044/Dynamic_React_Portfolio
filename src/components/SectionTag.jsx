// Renders a small "[ 02 · SYSTEM.PROFILE ]" style tag — the shared visual
// device that ties every section back to the "modules of one AI system"
// concept without needing bespoke markup per section.
export default function SectionTag({ index, label }) {
  return (
    <div className="section-tag">
      <span className="section-tag__index">{index}</span>
      <span className="section-tag__divider" />
      <span className="section-tag__label">{label}</span>
    </div>
  );
}
