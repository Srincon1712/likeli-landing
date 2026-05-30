const categories = [
  "Alojamientos boutique",
  "Glampings",
  "Tours",
  "Experiencias gastronomicas",
  "Fincas turisticas",
  "Aventura",
  "Restaurantes destino",
];

export default function TrustBar() {
  const tickerItems = [...categories, ...categories];

  return (
    <section className="trust-ticker-section border-b hairline" aria-label="Categorias de negocios">
      <div className="lk-container">
        <div className="trust-ticker">
          <span className="trust-ticker-label">Built for experience demand</span>
          <div className="trust-ticker-window">
            <div className="trust-ticker-track">
              {tickerItems.map((category, index) => (
                <span key={`${category}-${index}`} className="trust-ticker-item">
                  {category}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
