export const toolbarStyles = `
  .paper-toolbar {
    width: 100%;
    background: rgba(232,226,218,0.96);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    border-bottom: 1px solid #cac3b8;
    box-shadow: 0 1px 8px rgba(0,0,0,0.07);
    display: flex;
    align-items: center;
    justify-content: center;
    flex-wrap: nowrap;
    gap: 2px;
    padding: 5px 20px;
    min-height: 44px;
    overflow-x: auto;
  }
  .paper-toolbar::-webkit-scrollbar { height: 0; }

.tb-btn {
    display: inline-flex; align-items: center; justify-content: center;
    width: auto; height: 28px; border-radius: 5px; border: none;
    background: transparent; color: #5c5248; cursor: pointer;
    transition: background 0.1s, color 0.1s; flex-shrink: 0;
    padding: 4px; min-width: 30px;
  }
    .tb-btn--labeled {
    width: auto;   
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding-inline: 8px;

}

.tb-btn-label {
  font-size: 12px;
  font-weight: 500;
  white-space: nowrap;
}
  .tb-btn:hover:not(:disabled) { background: #ddd7ce; color: #1a1714; }
  .tb-btn.active { background: #3d3530; color: #f5f1eb; }
  .tb-btn.accent { background: #5a7a5c; color: #f0f5f0; }
  .tb-btn.accent:hover:not(:disabled) { background: #4a6a4c; }
  .tb-btn:disabled { opacity: 0.28; cursor: not-allowed; }

  .tb-sep { width: 1px; height: 18px; background: #cac3b8; margin: 0 4px; flex-shrink: 0; }

  .tb-select {
    height: 28px; padding: 0 8px; font-size: 12px;
    font-family: 'Lora', serif; border: 1px solid #cac3b8;
    border-radius: 6px; background: #faf7f2; color: #3d3530;
    cursor: pointer; outline: none; flex-shrink: 0;
  }
  .tb-select:hover { border-color: #a09488; }
`;
