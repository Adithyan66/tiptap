export const modalStyles = `
  .modal-overlay {
    position: fixed; inset: 0; z-index: 200;
    display: flex; align-items: center; justify-content: center;
    background: rgba(25,18,10,0.22);
    backdrop-filter: blur(4px); -webkit-backdrop-filter: blur(4px);
  }
  .modal-box {
    position: relative; background: #faf7f2;
    border-radius: 14px; border: 1px solid #d8d1c6;
    box-shadow: 0 8px 40px rgba(0,0,0,0.16); padding: 24px; width: 380px;
  }
  .modal-title { margin: 0 0 6px; font-size: 14px; font-weight: 600; color: #1a1714; font-family: 'Lora', serif; }
  .modal-subtitle { margin: 0 0 16px; font-size: 12px; color: #8a8070; font-family: 'Lora', serif; }
  .modal-label { display: block; font-size: 11.5px; font-weight: 600; color: #6a6058; letter-spacing: 0.04em; text-transform: uppercase; margin-bottom: 5px; font-family: 'DM Mono', monospace; }
  .modal-field { margin-bottom: 14px; }
  .modal-input {
    width: 100%; padding: 8px 12px; font-size: 12.5px; border-radius: 7px;
    border: 1px solid #cac3b8; background: #fff; color: #1a1714;
    outline: none; font-family: 'DM Mono', monospace;
    transition: border-color 0.15s;
  }
  .modal-input:focus { border-color: #8a7f72; }
  .modal-row { display: flex; gap: 8px; }
  .modal-row .modal-input { flex: 1; }
  .overlay-preview {
    display: flex; gap: 6px; flex-wrap: wrap; margin-top: 4px;
  }
  .overlay-chip {
    padding: 4px 10px; border-radius: 20px; font-size: 11.5px;
    border: 1.5px solid transparent; cursor: pointer;
    font-family: 'DM Mono', monospace; transition: all 0.1s;
    white-space: nowrap;
  }
  .overlay-chip.selected { border-color: #3d3530; font-weight: 600; }
  .modal-actions { display: flex; gap: 8px; margin-top: 18px; justify-content: flex-end; }
  .modal-cancel { padding: 7px 14px; font-size: 13px; border: none; background: transparent; color: #7a7068; cursor: pointer; border-radius: 7px; }
  .modal-cancel:hover { background: #ede8e0; }
  .modal-confirm { padding: 7px 18px; font-size: 13px; font-weight: 600; border: none; background: #3d3530; color: #f5f1eb; cursor: pointer; border-radius: 7px; transition: background 0.12s; }
  .modal-confirm:hover { background: #5a4f48; }
`;
