import { useReveal } from "../hooks/useReveal";

export default function CgpaRing({ value, scale = 10, label }) {
  const [ref, visible] = useReveal();
  const pct = value / scale;
  const radius = 54;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - pct);

  return (
    <div ref={ref} className="cgpa-ring">
      <svg viewBox="0 0 130 130" width="130" height="130">
        <circle cx="65" cy="65" r={radius} className="cgpa-ring__track" />
        <circle
          cx="65"
          cy="65"
          r={radius}
          className="cgpa-ring__progress"
          strokeDasharray={circumference}
          strokeDashoffset={visible ? offset : circumference}
        />
      </svg>
      <div className="cgpa-ring__center">
        <span className="cgpa-ring__value">{value}</span>
        <span className="cgpa-ring__scale">/ {scale}</span>
      </div>
      {label && <span className="cgpa-ring__label">{label}</span>}
    </div>
  );
}
