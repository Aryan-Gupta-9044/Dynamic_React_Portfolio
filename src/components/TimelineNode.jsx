import { useReveal } from "../hooks/useReveal";

export default function TimelineNode() {
  const [ref, visible] = useReveal(0.6);
  return <div ref={ref} className={`timeline__marker ${visible ? "is-active" : ""}`} />;
}
