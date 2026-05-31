function Main1({children,titulo,subtitulo,marca}) {
  return (
    <main className="main">
      <header className="topbar">
        <div>
          <p className="eyebrow">{marca}</p>
          <h1>{titulo}</h1>
          <p className="sub">{subtitulo}</p>
        </div>
        <div className="actions">
        </div>
      </header>
      <div className="dashboard">
        {children}
      </div>
    </main>
  );
}
export default Main1;
