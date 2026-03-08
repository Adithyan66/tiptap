export const YOUTUBE_STYLES = `
  .yt-node-wrapper {
    position: relative;
    width: 100%;
    margin: 1.2em 0;
    border-radius: 8px;
    overflow: hidden;
    background: #000;
    aspect-ratio: 16 / 9;
    box-shadow: 0 4px 24px rgba(0,0,0,0.13);
  }

  .yt-node-wrapper iframe {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    border: none;
    display: block;
  }

  .yt-controls {
    position: absolute;
    top: 8px;
    right: 8px;
    z-index: 10;
    display: flex;
    gap: 4px;
    opacity: 0;
    transition: opacity 0.15s;
    pointer-events: none;
  }
  .yt-node-wrapper:hover .yt-controls,
  .yt-node-wrapper.selected .yt-controls {
    opacity: 1;
    pointer-events: auto;
  }
  .yt-ctrl-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 28px;
    height: 28px;
    border-radius: 6px;
    border: none;
    background: rgba(10,10,10,0.60);
    color: #fff;
    cursor: pointer;
    backdrop-filter: blur(6px);
    transition: background 0.1s;
    padding: 0;
  }
  .yt-ctrl-btn:hover { background: rgba(10,10,10,0.85); }
  .yt-ctrl-btn.danger:hover { background: rgba(180,40,30,0.85); }

  .yt-modal-overlay {
    position: fixed; inset: 0; z-index: 200;
    display: flex; align-items: center; justify-content: center;
    background: rgba(10,8,5,0.22);
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
  }
  .yt-modal-box {
    background: #faf7f2;
    border-radius: 14px;
    border: 1px solid #d8d1c6;
    box-shadow: 0 8px 40px rgba(0,0,0,0.16);
    padding: 24px;
    width: 400px;
  }
  .yt-modal-title {
    margin: 0 0 4px;
    font-size: 14px;
    font-weight: 600;
    color: #1a1714;
    font-family: 'Lora', serif;
  }
  .yt-modal-hint {
    margin: 0 0 16px;
    font-size: 12px;
    color: #8a8070;
    font-family: 'DM Mono', monospace;
  }
  .yt-modal-input {
    width: 100%;
    padding: 9px 12px;
    font-size: 12.5px;
    border-radius: 7px;
    border: 1px solid #cac3b8;
    background: #fff;
    color: #1a1714;
    outline: none;
    font-family: 'DM Mono', monospace;
    box-sizing: border-box;
    transition: border-color 0.15s;
  }
  .yt-modal-input:focus { border-color: #8a7f72; }
  .yt-modal-actions {
    display: flex; gap: 8px; margin-top: 16px; justify-content: flex-end;
  }
  .yt-modal-cancel {
    padding: 7px 14px; font-size: 13px; border: none;
    background: transparent; color: #7a7068; cursor: pointer; border-radius: 7px;
  }
  .yt-modal-cancel:hover { background: #ede8e0; }
  .yt-modal-confirm {
    padding: 7px 18px; font-size: 13px; font-weight: 600;
    border: none; background: #c0392b; color: #fff;
    cursor: pointer; border-radius: 7px; transition: background 0.12s;
    display: flex; align-items: center; gap: 6px;
  }
  .yt-modal-confirm:hover { background: #a93226; }
  .yt-modal-confirm:disabled { background: #cac3b8; cursor: not-allowed; }

  .yt-error {
    position: absolute; inset: 0;
    display: flex; flex-direction: column;
    align-items: center; justify-content: center;
    background: #1a1714; color: #8a8070;
    font-family: 'DM Mono', monospace; font-size: 12px; gap: 8px;
  }
`;
