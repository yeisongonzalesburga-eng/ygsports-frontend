function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <span className="badge">YG Sports Perú</span>

        <h1>Ropa deportiva para verdaderos fanáticos del fútbol</h1>

        <p>
          Polos de equipos, sudaderas, shorts y medias deportivas con estilo
          moderno, calidad y precios competitivos.
        </p>

        <div className="hero-actions">
          <button>Ver productos</button>
          <button className="secondary">Cotizar por WhatsApp</button>
        </div>
      </div>

      <div className="hero-card">
        <div className="circle">⚽</div>
        <h3>Nueva colección</h3>
        <p>Polos, shorts y accesorios deportivos</p>
      </div>
    </section>
  );
}

export default Hero;