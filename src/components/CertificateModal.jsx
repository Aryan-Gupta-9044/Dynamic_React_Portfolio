import { useEffect, useRef, useState } from "react";
import {
  CloseIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ZoomInIcon,
  ZoomOutIcon,
  ExternalLinkIcon,
} from "./icons";

// Owns zoom/pan for a single certificate image. Mounted fresh (via `key`)
// each time the active certificate changes, so zoom/pan reset naturally on
// navigation without needing an effect to reset state imperatively.
function ImageStage({ certificate, zoomControlsRef }) {
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const dragRef = useRef(null);

  // Expose zoom in/out to the topbar buttons without lifting state up.
  useEffect(() => {
    zoomControlsRef.current = {
      zoomIn: () => setZoom((z) => Math.min(4, z + 0.5)),
      zoomOut: () => setZoom((z) => Math.max(1, z - 0.5)),
    };
  }, [zoomControlsRef]);

  const onWheel = (e) => {
    e.preventDefault();
    setZoom((z) => Math.min(4, Math.max(1, z - e.deltaY * 0.0015)));
  };

  const onPointerDown = (e) => {
    if (zoom <= 1) return;
    dragRef.current = { startX: e.clientX, startY: e.clientY, pan };
  };
  const onPointerMove = (e) => {
    if (!dragRef.current) return;
    const { startX, startY, pan: startPan } = dragRef.current;
    setPan({ x: startPan.x + (e.clientX - startX), y: startPan.y + (e.clientY - startY) });
  };
  const onPointerUp = () => {
    dragRef.current = null;
  };

  return (
    <div
      className="modal__image-stage"
      onWheel={onWheel}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerLeave={onPointerUp}
      onDoubleClick={() => {
        setZoom((z) => (z > 1 ? 1 : 2));
        setPan({ x: 0, y: 0 });
      }}
    >
      <img
        src={certificate.file}
        alt={certificate.title}
        className="modal__image"
        style={{
          transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
          cursor: zoom > 1 ? "grab" : "zoom-in",
        }}
        draggable={false}
      />
    </div>
  );
}

// Full-viewport certificate viewer/gallery. Supports both PDF (via the
// browser's native PDF renderer — full scroll/zoom/controls, no tiny iframe)
// and images (click-to-zoom + drag-to-pan when zoomed).
export default function CertificateModal({ certificates, index, onClose, onNavigate }) {
  const closeRef = useRef(null);
  const zoomControlsRef = useRef({ zoomIn: () => {}, zoomOut: () => {} });

  const certificate = index !== null && index !== undefined ? certificates[index] : null;

  useEffect(() => {
    if (!certificate) return;
    closeRef.current?.focus();
    document.body.style.overflow = "hidden";

    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onNavigate(1);
      if (e.key === "ArrowLeft") onNavigate(-1);
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [certificate, onClose, onNavigate]);

  if (!certificate) return null;

  const isImage = certificate.type === "image";

  return (
    <div className="modal-backdrop" onClick={onClose} role="presentation">
      <div
        className="modal modal--gallery"
        role="dialog"
        aria-modal="true"
        aria-labelledby="cert-modal-title"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal__topbar">
          <div className="modal__topbar-info">
            <h3 id="cert-modal-title">{certificate.title}</h3>
            <p>
              {certificate.issuer}
              {certificate.date ? ` · ${certificate.date}` : ""}
            </p>
          </div>
          <div className="modal__topbar-actions">
            {isImage && (
              <>
                <button
                  className="modal__icon-btn"
                  onClick={() => zoomControlsRef.current.zoomOut()}
                  aria-label="Zoom out"
                >
                  <ZoomOutIcon width={18} height={18} />
                </button>
                <button
                  className="modal__icon-btn"
                  onClick={() => zoomControlsRef.current.zoomIn()}
                  aria-label="Zoom in"
                >
                  <ZoomInIcon width={18} height={18} />
                </button>
              </>
            )}
            <a
              href={certificate.file}
              target="_blank"
              rel="noreferrer"
              className="modal__icon-btn"
              aria-label="Open in new tab"
            >
              <ExternalLinkIcon width={18} height={18} />
            </a>
            <button ref={closeRef} className="modal__icon-btn" onClick={onClose} aria-label="Close certificate viewer">
              <CloseIcon width={18} height={18} />
            </button>
          </div>
        </div>

        <div className="modal__viewport">
          {certificates.length > 1 && (
            <button className="modal__nav modal__nav--prev" onClick={() => onNavigate(-1)} aria-label="Previous certificate">
              <ChevronLeftIcon width={22} height={22} />
            </button>
          )}

          {isImage ? (
            <ImageStage key={index} certificate={certificate} zoomControlsRef={zoomControlsRef} />
          ) : (
            <object data={certificate.file} type="application/pdf" className="modal__pdf" aria-label={certificate.title}>
              <div className="modal__pdf-fallback">
                <p>Your browser can't preview this PDF inline.</p>
                <a href={certificate.file} target="_blank" rel="noreferrer" className="btn btn-primary">
                  Open PDF <ExternalLinkIcon width={14} height={14} />
                </a>
              </div>
            </object>
          )}

          {certificates.length > 1 && (
            <button className="modal__nav modal__nav--next" onClick={() => onNavigate(1)} aria-label="Next certificate">
              <ChevronRightIcon width={22} height={22} />
            </button>
          )}
        </div>

        {certificates.length > 1 && (
          <div className="modal__counter">
            {index + 1} / {certificates.length}
          </div>
        )}
      </div>
    </div>
  );
}
