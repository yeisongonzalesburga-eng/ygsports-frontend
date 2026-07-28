import AdminLayout from "../layouts/AdminLayout";

function Orders() {
  return (
    <AdminLayout>
      <div className="admin-page">
        <div className="admin-page-header">
          <div>
            <h1>Pedidos</h1>
            <p>Próximamente podrás gestionar los pedidos de la tienda.</p>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}

export default Orders;