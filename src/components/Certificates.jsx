import { useMemo, useState } from "react";
import { certificates, certificateCategories } from "../data/certificates";
import { achievements } from "../data/achievements";
import CertificateCard from "./CertificateCard";
import CertificateModal from "./CertificateModal";
import { useReveal } from "../hooks/useReveal";
import SectionTag from "./SectionTag";
import MissionNode from "./MissionNode";

export default function Certificates() {
  const [ref, visible] = useReveal();
  const [tab, setTab] = useState("Certificates");
  const [category, setCategory] = useState("All");
  const [activeIndex, setActiveIndex] = useState(null);

  const categories = useMemo(() => ["All", ...certificateCategories], []);

  const filtered = useMemo(
    () => (category === "All" ? certificates : certificates.filter((c) => c.category === category)),
    [category]
  );

  const openAt = (cert) => {
    const idx = filtered.findIndex((c) => c === cert);
    setActiveIndex(idx);
  };

  const navigate = (delta) => {
    setActiveIndex((i) => {
      if (i === null) return i;
      const next = (i + delta + filtered.length) % filtered.length;
      return next;
    });
  };

  return (
    <section id="certificates" className="section">
      <div className="container">
        <div ref={ref} className={`reveal ${visible ? "is-visible" : ""}`}>
          <SectionTag
            index="06"
            label={tab === "Certificates" ? "Credential.Vault" : "Mission.Log"}
          />
          <h2 className="section-heading">Proof of work</h2>

          <div className="pill-tabs pill-tabs--top">
            {["Certificates", "Achievements"].map((t) => (
              <button
                key={t}
                className={`pill-tab ${tab === t ? "is-active" : ""}`}
                onClick={() => setTab(t)}
              >
                {t}
              </button>
            ))}
          </div>

          {tab === "Certificates" ? (
            <>
              <div className="pill-tabs">
                {categories.map((c) => (
                  <button
                    key={c}
                    className={`pill-tab pill-tab--ghost ${category === c ? "is-active" : ""}`}
                    onClick={() => setCategory(c)}
                  >
                    {c}
                    {c !== "All" && (
                      <span className="pill-tab__count">
                        {certificates.filter((cert) => cert.category === c).length}
                      </span>
                    )}
                  </button>
                ))}
              </div>

              {filtered.length > 0 ? (
                <div className="cert-grid">
                  {filtered.map((c) => (
                    <CertificateCard key={c.title + c.category} certificate={c} onOpen={openAt} />
                  ))}
                </div>
              ) : (
                <div className="empty-state card">
                  <p>No certificates in this category yet.</p>
                </div>
              )}
            </>
          ) : (
            <>
              {achievements.length > 0 ? (
                <ol className="mission-log">
                  {achievements.map((a, i) => (
                    <li key={a.title} className="mission-log__item">
                      <MissionNode />
                      <div className="card mission-log__card">
                        <span className="mission-log__index">
                          MISSION {String(i + 1).padStart(2, "0")}
                        </span>
                        <h4>{a.title}</h4>
                        <p>{a.description}</p>
                        {a.date && <span className="achievement-card__date">{a.date}</span>}
                      </div>
                    </li>
                  ))}
                </ol>
              ) : (
                <div className="empty-state card">
                  <p>
                    No achievements added yet. Add verified entries to{" "}
                    <code>src/data/achievements.js</code> — they'll appear here automatically.
                  </p>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      <CertificateModal
        certificates={filtered}
        index={activeIndex}
        onClose={() => setActiveIndex(null)}
        onNavigate={navigate}
      />
    </section>
  );
}
