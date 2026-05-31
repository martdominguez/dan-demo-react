function Titulo({titulo,subtitulo,marca}) {
  return (
      <header className="topbar">
        <div>
          <p className="eyebrow">{marca}</p>
          <h1>{titulo}</h1>
          <p className="sub">{subtitulo}</p>
        </div>
        <div className="actions">
        </div>
      </header>
  );
}
export default Titulo;