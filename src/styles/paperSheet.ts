export const paperSheet = `
  .paper-sheet {
    margin-top: 40px; width: 794px; min-height: 1123px;
    background: #fffef9; border-radius: 2px; position: relative;
    box-shadow:
      0 1px 2px rgba(0,0,0,0.05), 0 3px 8px rgba(0,0,0,0.07),
      0 8px 24px rgba(0,0,0,0.08), 0 20px 60px rgba(0,0,0,0.06),
      0 0 0 1px rgba(0,0,0,0.035);
    background-image: repeating-linear-gradient(
      0deg, transparent, transparent 27.5px,
      rgba(170,160,145,0.065) 27.5px, rgba(170,160,145,0.065) 28.5px
    );
  }
  .paper-margin-rule {
    position: absolute; top: 0; left: 78px; bottom: 0;
    width: 1px; background: rgba(210,80,60,0.13); pointer-events: none;
  }
  .paper-content { padding: 68px 76px 90px 104px; }

  .paper-label { margin-top: 16px; font-size: 11px; color: #a09488; letter-spacing: 0.08em; font-family: 'DM Mono', monospace; user-select: none; }
`;
