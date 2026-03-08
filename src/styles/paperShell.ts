export const paperShell = `
  @import url('https://fonts.googleapis.com/css2?family=Lora:ital,wght@0,400;0,500;0,600;1,400&family=DM+Mono:wght@400;500&display=swap');

  *, *::before, *::after { box-sizing: border-box; }

  .paper-shell {
    min-height: 100vh;
    background: #e4dfd8;
    background-image:
      radial-gradient(ellipse at 15% 40%, rgba(160,148,130,0.15) 0%, transparent 55%),
      radial-gradient(ellipse at 85% 15%, rgba(140,130,115,0.10) 0%, transparent 50%);
    display: flex;
    flex-direction: column;
    align-items: center;
    padding-bottom: 100px;
    font-family: 'Lora', Georgia, serif;
  }
`;
