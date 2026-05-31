function CardTitle({ titulo, subtitulo }) {
  return (<div className="head">
  <div>
    <h2>{titulo}</h2>
    {!!subtitulo && <p className="muted">{subtitulo}</p>}
  </div>
</div>  );
}

export default CardTitle;
