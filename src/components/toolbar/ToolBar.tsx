import React, { useState, useCallback } from "react";
import type { Editor } from "@tiptap/react";
import InlineImageModal from "../modal/InlineImageModal";
import BgSectionEditModal from "../modal/BgSectionEditModal";
import { YoutubeModal } from "../modal/YoutubeModal";
import type { OverlayKey } from "../../editor/extensions/backgroundSectionConstants";
import { icons } from "./ToolbarIcons";
import { Btn, Sep } from "./ToolbarButton";
import { HEADINGS } from "./constants";
import LinkModal from "../modal/LinkModal";

interface ToolbarProps {
  editor: Editor;
}

const Toolbar: React.FC<ToolbarProps> = ({ editor }) => {
  const [showLink, setShowLink] = useState(false);
  const [showImage, setShowImage] = useState(false);
  const [showBgInsert, setShowBgInsert] = useState(false);
  const [showYoutube, setShowYoutube] = useState(false);

  const activeH =
    HEADINGS.find((h) =>
      h.value === 0
        ? editor.isActive("paragraph")
        : editor.isActive("heading", { level: h.value }),
    )?.value ?? 0;

  const handleLinkConfirm = useCallback(
    (url: string) => {
      if (url) {
        editor.chain().focus().setLink({ href: url, target: "_blank" }).run();
      } else {
        editor.chain().focus().unsetLink().run();
      }
      setShowLink(false);
    },
    [editor],
  );

  const handleImageConfirm = useCallback(
    (src: string, alt: string) => {
      if (src) editor.chain().focus().setImage({ src, alt }).run();
      setShowImage(false);
    },
    [editor],
  );

  const handleBgInsert = useCallback(
    (imageUrl: string, overlay: OverlayKey, minHeight: number) => {
      editor
        .chain()
        .focus()
        .insertContent({
          type: "backgroundSection",
          attrs: { backgroundImage: imageUrl, overlay, minHeight },
          content: [
            {
              type: "paragraph",
              content: [{ type: "text", text: " " }],
            },
          ],
        })
        .run();
      setShowBgInsert(false);
    },
    [editor],
  );

  const handleYoutubeInsert = useCallback(
    (embedUrl: string) => {
      editor
        .chain()
        .focus()
        .insertContent({
          type: "youtubeEmbed",
          attrs: { embedUrl },
        })
        .run();
      setShowYoutube(false);
    },
    [editor],
  );

  return (
    <>
      <div className="paper-toolbar">
        <Btn
          onClick={() => editor.chain().focus().undo().run()}
          disabled={!editor.can().undo()}
          title="Undo (⌘Z)"
        >
          {icons.undo}
        </Btn>
        <Btn
          onClick={() => editor.chain().focus().redo().run()}
          disabled={!editor.can().redo()}
          title="Redo (⌘⇧Z)"
        >
          {icons.redo}
        </Btn>

        <Sep />

        <select
          className="tb-select"
          value={activeH}
          onChange={(e) => {
            const v = Number(e.target.value);
            if (v === 0) {
              editor.chain().focus().setParagraph().run();
            } else {
              editor
                .chain()
                .focus()
                .toggleHeading({ level: v as 1 | 2 | 3 | 4 | 5 | 6 })
                .run();
            }
          }}
        >
          {HEADINGS.map((h) => (
            <option key={h.value} value={h.value}>
              {h.label}
            </option>
          ))}
        </select>

        <Sep />

        <Btn
          onClick={() => editor.chain().focus().toggleBold().run()}
          isActive={editor.isActive("bold")}
          title="Bold (⌘B)"
        >
          {icons.bold}
        </Btn>
        <Btn
          onClick={() => editor.chain().focus().toggleItalic().run()}
          isActive={editor.isActive("italic")}
          title="Italic (⌘I)"
        >
          {icons.italic}
        </Btn>
        <Btn
          onClick={() => editor.chain().focus().toggleUnderline().run()}
          isActive={editor.isActive("underline")}
          title="Underline (⌘U)"
        >
          {icons.underline}
        </Btn>
        <Btn
          onClick={() => editor.chain().focus().toggleStrike().run()}
          isActive={editor.isActive("strike")}
          title="Strikethrough"
        >
          {icons.strike}
        </Btn>

        <Sep />

        <Btn
          onClick={() => editor.chain().focus().setTextAlign("left").run()}
          isActive={editor.isActive({ textAlign: "left" })}
          title="Align Left"
        >
          {icons.alignLeft}
        </Btn>
        <Btn
          onClick={() => editor.chain().focus().setTextAlign("center").run()}
          isActive={editor.isActive({ textAlign: "center" })}
          title="Align Center"
        >
          {icons.alignCenter}
        </Btn>
        <Btn
          onClick={() => editor.chain().focus().setTextAlign("right").run()}
          isActive={editor.isActive({ textAlign: "right" })}
          title="Align Right"
        >
          {icons.alignRight}
        </Btn>
        <Btn
          onClick={() => editor.chain().focus().setTextAlign("justify").run()}
          isActive={editor.isActive({ textAlign: "justify" })}
          title="Justify"
        >
          {icons.alignJustify}
        </Btn>

        <Sep />

        <Btn
          onClick={() => setShowLink(true)}
          isActive={editor.isActive("link")}
          title="Insert Link (⌘K)"
        >
          {icons.link}
        </Btn>
        {editor.isActive("link") && (
          <Btn
            onClick={() => editor.chain().focus().unsetLink().run()}
            title="Remove Link"
          >
            {icons.unlink}
          </Btn>
        )}

        <Btn
          onClick={() => setShowImage(true)}
          title="Insert Inline Image"
        >
          {icons.image}
        </Btn>

        <Sep />

        <Btn
          onClick={() => setShowBgInsert(true)}
          isAccent
          title="Insert Background Section — text floats over an image"
          label="Background Image"
        >
          {icons.bgSection}
          
        </Btn>

        <Btn
          onClick={() => setShowYoutube(true)}
          isAccent
          title="Insert YouTube video"
          label='Embed YouTube Video'
        >
          {icons.youtube}
        </Btn>
      </div>

      {showLink && (
        <LinkModal
          initialUrl={editor.getAttributes("link").href ?? ""}
          onConfirm={handleLinkConfirm}
          onClose={() => setShowLink(false)}
        />
      )}
      {showImage && (
        <InlineImageModal
          onConfirm={handleImageConfirm}
          onClose={() => setShowImage(false)}
        />
      )}
      {showBgInsert && (
        <BgSectionEditModal
          isInsert
          onConfirm={handleBgInsert}
          onClose={() => setShowBgInsert(false)}
        />
      )}
      {showYoutube && (
        <YoutubeModal
          isInsert
          onConfirm={handleYoutubeInsert}
          onClose={() => setShowYoutube(false)}
        />
      )}
    </>
  );
};

export default Toolbar;
