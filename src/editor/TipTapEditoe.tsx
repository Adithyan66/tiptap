import React from "react";
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Underline from "@tiptap/extension-underline";
import TextAlign from "@tiptap/extension-text-align";
import Link from "@tiptap/extension-link";
import Image from "@tiptap/extension-image";
import Toolbar from "../components/toolbar/ToolBar";
import { BackgroundSection } from "./extensions/backgroundSection"
import { YoutubeEmbed } from "./extensions/YoutubeEmbed";
import { GLOBAL_STYLE } from "./globalStyle";
import { YOUTUBE_STYLES } from "./youtubeEmbedStyles";

interface TipTapEditorProps {
  initialContent?: string;
  onChange?: (html: string) => void;
}

const TipTapEditor: React.FC<TipTapEditorProps> = ({
  initialContent = "<h1>Untitled Document</h1><p></p>",
  onChange,
}) => {
  const editor = useEditor({
    extensions: [
      StarterKit.configure({ heading: { levels: [1, 2, 3, 4, 5, 6] } }),
      Underline,
      TextAlign.configure({ types: ["heading", "paragraph"] }),
      Link.configure({ openOnClick: false }),
      Image,
      BackgroundSection,
      YoutubeEmbed,
    ],
    content: initialContent,
    editorProps: {
      attributes: { "data-placeholder": "Start writing your document…" },
    },
    onUpdate: ({ editor }) => onChange?.(editor.getHTML()),
  });

  return (
    <>
      <style>{GLOBAL_STYLE}</style>
      <style>{YOUTUBE_STYLES}</style>

      <div className="paper-shell">
        <div style={{ width: "100%", position: "sticky", top: 0, zIndex: 50 }}>
          {editor && <Toolbar editor={editor} />}
        </div>

        <div className="paper-sheet">
          <div className="paper-margin-rule" />
          <div className="paper-content">
            {editor && <EditorContent editor={editor} />}
          </div>
        </div>

      </div>
    </>
  );
};

export default TipTapEditor;

