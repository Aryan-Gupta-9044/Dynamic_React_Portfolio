import { useReveal } from "../hooks/useReveal";
import { useRole } from "../hooks/useRole";
import SectionTag from "./SectionTag";
import TechOrbit from "./TechOrbit";

export default function TechStack() {
  const [ref, visible] = useReveal();
  const { activeRole } = useRole();

  return (
    <section id="stack" className="section">
      <div className="container">
        <div ref={ref} className={`reveal ${visible ? "is-visible" : ""}`}>
          <SectionTag index="04" label="Tech.Orbit" />
          <h2 className="section-heading">Technology ecosystem</h2>
          <p className="section-lede">
            Every ring is a category — hover or focus a node for details.
            {activeRole ? " Nodes relevant to the role you picked are highlighted." : ""}
          </p>

          <TechOrbit />
        </div>
      </div>
    </section>
  );
}
