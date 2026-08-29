export default function CertificateCard({ certificate, onOpen }) {
  return (
    <button className="card spotlight cert-card" onClick={() => onOpen(certificate)}>
      <div className="cert-card__image-wrap">
        <img
          src={certificate.thumbnail}
          alt={certificate.title}
          className="cert-card__image"
          loading="lazy"
          decoding="async"
        />
        {certificate.type === "pdf" && <span className="cert-card__badge">PDF</span>}
        <span className="cert-card__overlay">View Certificate</span>
      </div>
      <div className="cert-card__meta">
        <h4 className="cert-card__title">{certificate.title}</h4>
        {certificate.issuer && <p className="cert-card__issuer">{certificate.issuer}</p>}
        {certificate.date && <span className="cert-card__date">{certificate.date}</span>}
      </div>
    </button>
  );
}
