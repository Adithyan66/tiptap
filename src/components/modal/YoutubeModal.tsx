import { useState } from "react";
import { parseYoutubeUrl } from "../../utils/parseYoutubeUrl";

interface YtModalProps {
  initialUrl?: string;
  onConfirm: (embedUrl: string) => void;
  onClose: () => void;
  isInsert?: boolean;
}

export const YoutubeModal = ({
  initialUrl = "",
  onConfirm,
  onClose,
  isInsert = false,
}: YtModalProps) => {
  const [raw, setRaw] = useState(initialUrl);
  const embedUrl = parseYoutubeUrl(raw);
  const isValid = !!embedUrl;

  return (
    <div className="yt-modal-overlay" onClick={onClose}>
      <div className="yt-modal-box" onClick={(e) => e.stopPropagation()}>

        <p className="yt-modal-title">
          {isInsert ? "Insert YouTube Video" : "Edit YouTube Video"}
        </p>
        <p className="yt-modal-hint">
          Paste any YouTube link — watch, short, or share URL
        </p>

        <input
          autoFocus
          className="yt-modal-input"
          type="url"
          placeholder="https://www.youtube.com/watch?v=..."
          value={raw}
          onChange={(e) => setRaw(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && isValid) onConfirm(embedUrl!);
            if (e.key === "Escape") onClose();
          }}
        />

        {raw && (
          <p style={{
            margin: "8px 0 0",
            fontSize: 11,
            fontFamily: "'DM Mono', monospace",
            color: isValid ? "#4a7a4c" : "#b0392b",
          }}>
            {isValid ? `✓ ${embedUrl}` : "✗ Could not parse a YouTube video ID"}
          </p>
        )}

        <div className="yt-modal-actions">
          <button className="yt-modal-cancel" type="button" onClick={onClose}>
            Cancel
          </button>
          <button
            className="yt-modal-confirm"
            type="button"
            disabled={!isValid}
            onClick={() => isValid && onConfirm(embedUrl!)}
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
              <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2C0 8.1 0 12 0 12s0 3.9.5 5.8a3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1C24 15.9 24 12 24 12s0-3.9-.5-5.8zM9.7 15.5V8.5l6.3 3.5-6.3 3.5z"/>
            </svg>
            {isInsert ? "Insert" : "Apply"}
          </button>
        </div>
      </div>
    </div>
  );
};
