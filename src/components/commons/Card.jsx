function Card({ titulo, subtitulo, children }) {
  return (
    <article className="card">
      <div className="head">
        <div>
          <h2>{titulo}</h2>
          <p className="muted">{subtitulo}</p>
        </div>
      </div>
      {children}
    </article>
  );
}

export default Card;
