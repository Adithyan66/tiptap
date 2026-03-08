import React, { useState } from "react";

interface LinkModalProps {
  onConfirm: (url: string) => void;
  onClose: () => void;
  initialUrl?: string;
}

const LinkModal: React.FC<LinkModalProps> = ({
  onConfirm,
  onClose,
  initialUrl = "",
}) => {
  const [url, setUrl] = useState(initialUrl);

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <p className="modal-title">Insert Link</p>
        <input
          autoFocus
          className="modal-input"
          type="url"
          placeholder="https://example.com"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") onConfirm(url);
            if (e.key === "Escape") onClose();
          }}
        />
        <div className="modal-actions">
          <button className="modal-cancel" type="button" onClick={onClose}>
            Cancel
          </button>
          <button
            className="modal-confirm"
            type="button"
            onClick={() => onConfirm(url)}
          >
            Apply
          </button>
        </div>
      </div>
    </div>
  );
};

export default LinkModal;

