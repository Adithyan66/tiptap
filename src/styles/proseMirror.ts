export const proseMirror = `
  .paper-content .ProseMirror {
    outline: none; min-height: 965px;
    font-family: 'Lora', Georgia, serif; font-size: 15px;
    line-height: 1.9; color: #19160f; caret-color: #3d3530;
    word-break: break-word;
  }
  .paper-content .ProseMirror p { margin: 0 0 0.6em; }
  .paper-content .ProseMirror p.is-editor-empty:first-child::before {
    content: attr(data-placeholder); color: #b8af9f;
    pointer-events: none; float: left; height: 0; font-style: italic;
  }
  .paper-content .ProseMirror h1 { font-size: 2.1rem; font-weight: 600; letter-spacing: -0.015em; margin: 0.5em 0 0.3em; color: #0f0d09; }
  .paper-content .ProseMirror h2 { font-size: 1.55rem; font-weight: 600; margin: 0.55em 0 0.3em; }
  .paper-content .ProseMirror h3 { font-size: 1.22rem; font-weight: 600; margin: 0.5em 0 0.25em; }
  .paper-content .ProseMirror h4 { font-size: 1.05rem; font-weight: 600; margin: 0.45em 0 0.2em; }
  .paper-content .ProseMirror h5 { font-size: 0.9rem; font-weight: 600; letter-spacing: 0.06em; text-transform: uppercase; margin: 0.4em 0 0.18em; }
  .paper-content .ProseMirror h6 { font-size: 0.8rem; font-weight: 600; letter-spacing: 0.08em; text-transform: uppercase; color: #7a7060; margin: 0.35em 0 0.15em; }
  .paper-content .ProseMirror strong { font-weight: 600; }
  .paper-content .ProseMirror em { font-style: italic; }
  .paper-content .ProseMirror u { text-underline-offset: 3px; }
  .paper-content .ProseMirror s { text-decoration-color: #a09080; }
  .paper-content .ProseMirror a { color: #4a6fa5; text-decoration: underline; text-underline-offset: 2px; cursor: pointer; }
  .paper-content .ProseMirror a:hover { color: #2e4d7a; }
  .paper-content .ProseMirror img { max-width: 100%; border-radius: 6px; margin: 0.5em 0; box-shadow: 0 2px 14px rgba(0,0,0,0.09); }
`;
