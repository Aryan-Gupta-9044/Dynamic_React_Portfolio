import { useState } from "react";
import { techStack } from "../data/techstack";
import { useRole } from "../hooks/useRole";

// The single source of truth for Tech Stack — every technology in
// src/data/techstack.js is represented here as an orbiting node, grouped
// into one ring per category, so nothing needs to be duplicated as a
// separate list beneath it. A visually-hidden list still ships for screen
// readers / no-JS, so no information is visual-only.
const RING_RADIUS = [92, 138, 184, 230, 276];

function buildNodes() {
  const nodes = [];
  techStack.forEach((group, ringIndex) => {
    const radius = RING_RADIUS[ringIndex % RING_RADIUS.length];
    const count = group.items.length;
    const startAngle = (ringIndex * 47) % 360; // stagger each ring's starting angle
    group.items.forEach((item, i) => {
      const angle = startAngle + (360 / count) * i;
      nodes.push({ ...item, category: group.category, radius, angle, ring: ringIndex });
    });
  });
  return nodes;
}

const NODES = buildNodes();

function polar(angle, radius) {
  const rad = (angle * Math.PI) / 180;
  return { x: Math.cos(rad) * radius, y: Math.sin(rad) * radius };
}

export default function TechOrbit() {
  const { activeRole } = useRole();
  const [hovered, setHovered] = useState(null);

  return (
    <div className="tech-orbit-scale-wrap">
      <div className="tech-orbit">
      <svg className="tech-orbit__lines" viewBox="-300 -300 600 600" aria-hidden="true">
        {RING_RADIUS.slice(0, techStack.length).map((r) => (
          <circle key={r} cx="0" cy="0" r={r} className="tech-orbit__ring-line" />
        ))}
        {NODES.map((n) => {
          const { x, y } = polar(n.angle, n.radius);
          const isHot = hovered === n.name;
          return (
            <line
              key={n.name}
              x1="0"
              y1="0"
              x2={x}
              y2={y}
              className={`tech-orbit__line ${isHot ? "is-active" : ""}`}
            />
          );
        })}
      </svg>

      <div className="tech-orbit__core">
        <span>AG</span>
      </div>

      {NODES.map((n, i) => {
        const { x, y } = polar(n.angle, n.radius);
        const dimmed = activeRole && !n.roles?.includes(activeRole);
        const isHot = hovered === n.name;
        return (
          <button
            key={n.name}
            type="button"
            className={`tech-orbit__node ${dimmed ? "is-dimmed" : ""} ${isHot ? "is-hot" : ""}`}
            style={{
              "--tx": `${x}px`,
              "--ty": `${y}px`,
              animationDelay: `${(i % 6) * 0.4}s`,
            }}
            onMouseEnter={() => setHovered(n.name)}
            onMouseLeave={() => setHovered(null)}
            onFocus={() => setHovered(n.name)}
            onBlur={() => setHovered(null)}
          >
            {n.name}
            <span className="tech-orbit__tooltip">{n.category}</span>
          </button>
        );
      })}

      <ul className="visually-hidden">
        {NODES.map((n) => (
          <li key={n.name}>
            {n.name} — {n.category}
          </li>
        ))}
      </ul>
      </div>
    </div>
  );
}
