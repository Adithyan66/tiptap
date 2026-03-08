import {
  Node,
  NodeViewWrapper,
  ReactNodeViewRenderer,
} from "@tiptap/react";
import type { NodeViewProps } from "@tiptap/react";
import { useState } from "react";
import { YoutubeModal } from "../../components/modal/YoutubeModal";

const YoutubeNodeView = ({ node, updateAttributes, deleteNode, selected }: NodeViewProps) => {
  const { embedUrl } = node.attrs as { embedUrl: string };
  const [showEdit, setShowEdit] = useState(false);

  return (
    <NodeViewWrapper>
      <div className={`yt-node-wrapper${selected ? " selected" : ""}`}>

        {embedUrl ? (
          <iframe
            src={embedUrl}
            title="YouTube video"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <div className="yt-error">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor" opacity="0.4">
              <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2C0 8.1 0 12 0 12s0 3.9.5 5.8a3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1C24 15.9 24 12 24 12s0-3.9-.5-5.8zM9.7 15.5V8.5l6.3 3.5-6.3 3.5z"/>
            </svg>
            <span>No video URL set</span>
          </div>
        )}

        <div className="yt-controls" contentEditable={false}>
          <button
            type="button"
            className="yt-ctrl-btn"
            title="Edit video URL"
            onMouseDown={(e) => { e.preventDefault(); setShowEdit(true); }}
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
              <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
            </svg>
          </button>
          <button
            type="button"
            className="yt-ctrl-btn danger"
            title="Remove video"
            onMouseDown={(e) => { e.preventDefault(); deleteNode(); }}
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="3 6 5 6 21 6"/>
              <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>
              <path d="M10 11v6"/><path d="M14 11v6"/>
              <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>
            </svg>
          </button>
        </div>

      </div>

      {showEdit && (
        <YoutubeModal
          initialUrl={embedUrl}
          onConfirm={(url) => { updateAttributes({ embedUrl: url }); setShowEdit(false); }}
          onClose={() => setShowEdit(false)}
        />
      )}
    </NodeViewWrapper>
  );
};

export const YoutubeEmbed = Node.create({
  name: "youtubeEmbed",
  group: "block",
  atom: true,
  draggable: true,

  addAttributes() {
    return {
      embedUrl: { default: "" },
    };
  },

  parseHTML() {
    return [{ tag: "div[data-youtube-embed]" }];
  },

  renderHTML({ HTMLAttributes }) {
    return [
      "div",
      {
        "data-youtube-embed": "",
        style: "position:relative;width:100%;aspect-ratio:16/9;",
      },
      [
        "iframe",
        {
          src: HTMLAttributes.embedUrl,
          frameborder: "0",
          allowfullscreen: "true",
          style: "width:100%;height:100%;border:none;",
        },
      ],
    ];
  },

  addNodeView() {
    return ReactNodeViewRenderer(YoutubeNodeView);
  },
});
