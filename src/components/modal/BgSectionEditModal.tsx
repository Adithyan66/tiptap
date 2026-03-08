import { useState } from "react";
import {
  OVERLAYS,
  type OverlayKey,
} from "../../editor/extensions/backgroundSectionConstants";


interface BgSectionModalProps {
  initialImage?: string;
  initialOverlay?: OverlayKey;
  initialMinHeight?: number;
  onConfirm: (imageUrl: string, overlay: OverlayKey, minHeight: number) => void;
  onClose: () => void;
  isInsert?: boolean;
}

const BgSectionEditModal = ({
  initialImage = "",
  initialOverlay = "dark-30",
  initialMinHeight = 220,
  onConfirm,
  onClose,
  isInsert = false,
}: BgSectionModalProps) => {
  const [img, setImg] = useState(initialImage);
  const [ov, setOv] = useState<OverlayKey>(initialOverlay);
  const [mh, setMh] = useState(String(initialMinHeight));

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <p className="modal-title">
          {isInsert ? "Insert Background Section" : "Edit Background Section"}
        </p>
        <p className="modal-subtitle">
          Paste an image URL; text will float over it.
        </p>

        <div className="modal-field">
          <label className="modal-label">Image URL</label>
          <input
            autoFocus
            className="modal-input"
            type="url"
            placeholder="https://example.com/photo.jpg"
            value={img}
            onChange={(e) => setImg(e.target.value)}
          />
        </div>

        <div className="modal-field">
          <label className="modal-label">Overlay</label>
          <div className="overlay-preview">
            {OVERLAYS.map((o) => (
              <button
                key={o.value}
                type="button"
                className={`overlay-chip${ov === o.value ? " selected" : ""}`}
                style={{
                  background: o.style === "transparent" ? "#f0ece5" : o.style,
                  color: o.textHint === "light" ? "#fff" : "#1a1714",
                  borderColor: ov === o.value ? "#3d3530" : "transparent",
                }}
                onClick={() => setOv(o.value)}
              >
                {o.label}
              </button>
            ))}
          </div>
        </div>

        <div className="modal-field">
          <label className="modal-label">Min Height (px)</label>
          <input
            className="modal-input"
            type="number"
            min={80}
            max={900}
            step={20}
            value={mh}
            onChange={(e) => setMh(e.target.value)}
            style={{ width: 120 }}
          />
        </div>

        <div className="modal-actions">
          <button className="modal-cancel" type="button" onClick={onClose}>
            Cancel
          </button>
          <button
            className="modal-confirm"
            type="button"
            onClick={() => onConfirm(img, ov, Number(mh) || 220)}
          >
            {isInsert ? "Insert" : "Apply"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default BgSectionEditModal;
