function CategorySection({ categories }) {
  return (
    <section className="section">
      <div className="section-header">
        <span>CATEGORÍAS</span>
        <h2>Compra por categoría</h2>
      </div>

      <div className="category-grid">
        {categories.map((cat) => (
          <div className="category-card" key={cat.id}>
            <div className="category-icon">🔥</div>
            <h3>{cat.nombre}</h3>
            <p>{cat.descripcion}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default CategorySection;