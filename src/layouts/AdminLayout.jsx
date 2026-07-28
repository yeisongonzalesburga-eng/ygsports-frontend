import { Link } from "react-router-dom";

function AdminLayout({ children }) {
  return (
    <div className="admin-dashboard">
      <aside className="admin-sidebar">
        <h2>YG Sports</h2>

        <nav>
          <Link to="/admin/dashboard">Dashboard</Link>
          <Link to="/admin/categories">Categorías</Link>
          <Link to="/admin/products">Productos</Link>
          <Link to="/admin/orders">Pedidos</Link>
        </nav>
      </aside>

      <main className="admin-main">
        {children}
      </main>
    </div>
  );
}

export default AdminLayout;