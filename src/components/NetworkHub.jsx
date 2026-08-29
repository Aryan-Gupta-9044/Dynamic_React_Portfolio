import { links } from "../data/links";
import { ICONS } from "./icons";

// Positions satellites evenly around the central node. Purely decorative —
// the accessible LinkCard grid below still carries the real, clickable info.
export default function NetworkHub() {
  const count = links.length;
  const radius = 130;

  return (
    <div className="network-hub-scale-wrap">
      <div className="network-hub" aria-hidden="true">
        <svg className="network-hub__lines" viewBox="-160 -160 320 320">
          {links.map((_, i) => {
            const angle = (i / count) * 2 * Math.PI - Math.PI / 2;
            const x = Math.cos(angle) * radius;
            const y = Math.sin(angle) * radius;
            return <line key={i} x1="0" y1="0" x2={x} y2={y} className="network-hub__line" />;
          })}
        </svg>

        <div className="network-hub__core">ARYAN</div>

        {links.map((link, i) => {
          const angle = (i / count) * 2 * Math.PI - Math.PI / 2;
          const x = Math.cos(angle) * radius;
          const y = Math.sin(angle) * radius;
          const Icon = ICONS[link.icon];
          return (
            <div
              key={link.label}
              className="network-hub__node"
              style={{ "--nx": `${x}px`, "--ny": `${y}px` }}
            >
              {Icon && <Icon width={18} height={18} />}
            </div>
          );
        })}
      </div>
    </div>
  );
}
