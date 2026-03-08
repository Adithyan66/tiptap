export const bgSectionStyles = `
  .bg-section-wrapper {
    position: relative;
    border-radius: 8px;
    overflow: hidden;
    margin: 1.2em 0;
    min-height: 120px;
  }
  .bg-section-image {
    position: absolute;
    inset: 0;
    background-size: cover;
    background-position: center;
    background-repeat: no-repeat;
    z-index: 0;
  }
  .bg-section-overlay {
    position: absolute;
    inset: 0;
    z-index: 1;
    pointer-events: none;
    transition: background 0.2s;
  }
  .bg-section-content {
    position: relative;
    z-index: 2;
    padding: 32px 36px;
    min-height: 120px;
  }
  .bg-section-wrapper.ProseMirror-selectednode {
    outline: 2px solid #5a7a5c;
    outline-offset: 2px;
  }
  .bg-section-controls {
    position: absolute;
    top: 8px; right: 8px;
    z-index: 10;
    display: flex;
    gap: 4px;
    opacity: 0;
    transition: opacity 0.15s;
  }
  .bg-section-wrapper:hover .bg-section-controls,
  .bg-section-wrapper.ProseMirror-selectednode .bg-section-controls {
    opacity: 1;
  }
  .bg-ctrl-btn {
    display: inline-flex; align-items: center; justify-content: center;
    width: 26px; height: 26px; border-radius: 5px; border: none;
    background: rgba(20,16,10,0.55); color: #f5f1eb;
    cursor: pointer; backdrop-filter: blur(6px);
    transition: background 0.1s; flex-shrink: 0; padding: 0;
  }
  .bg-ctrl-btn:hover { background: rgba(20,16,10,0.80); }
  .bg-ctrl-btn.danger:hover { background: rgba(160,50,40,0.85); }

  .bg-section-content .ProseMirror p,
  .bg-section-content p { margin: 0 0 0.5em; }
`;
