function ProductSection({ products, onSelectProduct }) {
  return (
    <section className="section products-section">
      <div className="section-header">
        <span>PRODUCTOS</span>
        <h2>Productos destacados</h2>
      </div>

      <div className="product-grid">
        {products.map((prod) => (
          <div
            className="product-card"
            key={prod.id}
            onClick={() => onSelectProduct(prod)}
            style={{ cursor: "pointer" }}
          >
            <div className="product-image">
              {prod.imagen ? (
                <img
                  src={prod.imagen}
                  alt={prod.nombre}
                  className="product-img"
                />
              ) : (
                <div className="product-no-image">
                  Sin imagen
                </div>
              )}
            </div>

            <div className="product-info">
              <h3>{prod.nombre}</h3>

              <p>{prod.descripcion}</p>

              <div className="product-bottom">
                <strong>
                  S/ {Number(prod.precio).toFixed(2)}
                </strong>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectProduct(prod);
                  }}
                >
                  Ver producto
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default ProductSection;