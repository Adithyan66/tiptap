import { useState } from "react";
import {
  Node,
  NodeViewWrapper,
  NodeViewContent,
  ReactNodeViewRenderer,
} from "@tiptap/react";
import type { NodeViewProps } from "@tiptap/react";
import BgSectionEditModal from "../../components/modal/BgSectionEditModal";
import {
  type BgSectionAttrs,
  overlayStyle,
  overlayTextHint,
  type OverlayKey,
} from "./backgroundSectionConstants";

const BackgroundSectionNodeView = ({
  node,
  updateAttributes,
  deleteNode,
  selected,
}: NodeViewProps) => {
  const { backgroundImage, overlay, minHeight } = node.attrs as BgSectionAttrs;
  const [showEdit, setShowEdit] = useState(false);
  const textColor =
    overlayTextHint(overlay) === "light" ? "#ffffff" : "#19160f";

  return (
    <NodeViewWrapper>
      <div
        className={`bg-section-wrapper${
          selected ? " ProseMirror-selectednode" : ""
        }`}
        style={{ minHeight }}
      >
        {backgroundImage && (
          <div
            className="bg-section-image"
            style={{ backgroundImage: `url(${backgroundImage})` }}
          />
        )}

        <div
          className="bg-section-overlay"
          style={{ background: overlayStyle(overlay) }}
        />

        <div className="bg-section-controls" contentEditable={false}>
          <button
            type="button"
            className="bg-ctrl-btn"
            title="Edit background"
            onMouseDown={(e) => {
              e.preventDefault();
              setShowEdit(true);
            }}
          >
            <svg
              width="13"
              height="13"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
              <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
            </svg>
          </button>
          <button
            type="button"
            className="bg-ctrl-btn danger"
            title="Remove background section"
            onMouseDown={(e) => {
              e.preventDefault();
              deleteNode();
            }}
          >
            <svg
              width="13"
              height="13"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="3 6 5 6 21 6" />
              <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
              <path d="M10 11v6" />
              <path d="M14 11v6" />
              <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
            </svg>
          </button>
        </div>

        <NodeViewContent
          className="bg-section-content"
          style={{ color: textColor, fontFamily: "'Lora', Georgia, serif" }}
        />
      </div>

      {showEdit && (
        <BgSectionEditModal
          initialImage={backgroundImage}
          initialOverlay={overlay}
          initialMinHeight={minHeight}
          onConfirm={(img, ov, mh) => {
            updateAttributes({
              backgroundImage: img,
              overlay: ov,
              minHeight: mh,
            });
            setShowEdit(false);
          }}
          onClose={() => setShowEdit(false)}
        />
      )}
    </NodeViewWrapper>
  );
};

export const BackgroundSection = Node.create({
  name: "backgroundSection",
  group: "block",
  content: "block+",
  defining: true,
  isolating: false,

  addAttributes() {
    return {
      backgroundImage: { default: "" },
      overlay: { default: "dark-30" as OverlayKey },
      minHeight: { default: 200 },
    };
  },

  parseHTML() {
    return [{ tag: "div[data-bg-section]" }];
  },

  renderHTML({ HTMLAttributes }) {
    return [
      "div",
      {
        "data-bg-section": "",
        style: `
          position:relative;
          background-image:url(${HTMLAttributes.backgroundImage});
          background-size:cover;
          background-position:center;
          min-height:${HTMLAttributes.minHeight}px;
        `,
      },
      0,
    ];
  },

  addNodeView() {
    return ReactNodeViewRenderer(BackgroundSectionNodeView);
  },
});
