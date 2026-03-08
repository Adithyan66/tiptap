import React, { useState } from "react";

interface InlineImageModalProps {
  onConfirm: (src: string, alt: string) => void;
  onClose: () => void;
}

const InlineImageModal: React.FC<InlineImageModalProps> = ({
  onConfirm,
  onClose,
}) => {
  const [src, setSrc] = useState("");
  const [alt, setAlt] = useState("");

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <p className="modal-title">Insert Image</p>
        <div className="modal-field">
          <input
            autoFocus
            className="modal-input"
            type="url"
            placeholder="https://example.com/photo.jpg"
            value={src}
            onChange={(e) => setSrc(e.target.value)}
          />
        </div>
        <div className="modal-field">
          <input
            className="modal-input"
            type="text"
            placeholder="Alt text (optional)"
            value={alt}
            onChange={(e) => setAlt(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") onConfirm(src, alt);
              if (e.key === "Escape") onClose();
            }}
            style={{ fontFamily: "'Lora', serif", fontSize: 13 }}
          />
        </div>
        <div className="modal-actions">
          <button className="modal-cancel" type="button" onClick={onClose}>
            Cancel
          </button>
          <button
            className="modal-confirm"
            type="button"
            onClick={() => onConfirm(src, alt)}
          >
            Insert
          </button>
        </div>
      </div>
    </div>
  );
};

export default InlineImageModal;

