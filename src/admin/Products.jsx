import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import AdminLayout from "../layouts/AdminLayout.jsx";
import { getCategories } from "../services/categoryService.js";
import { uploadProductImage } from "../services/uploadService.js";
import {
  createProduct,
  deleteProduct,
  getProducts,
  toggleProductStatus,
  updateProduct,
} from "../services/productService.js";

function Products() {
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [imageFile, setImageFile] = useState(null);
  const [editingProduct, setEditingProduct] = useState(null);
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    nombre: "",
    descripcion: "",
    precio: "",
    categoryId: "",
    imagen: "",
    activo: true,
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [productsData, categoriesData] = await Promise.all([
        getProducts(),
        getCategories(),
      ]);

      setProducts(Array.isArray(productsData) ? productsData : []);
      setCategories(Array.isArray(categoriesData) ? categoriesData : []);
    } catch (error) {
      console.error("Error al cargar datos:", error);
      alert("No se pudieron cargar los productos.");
    }
  };

  const resetForm = () => {
    setForm({
      nombre: "",
      descripcion: "",
      precio: "",
      categoryId: "",
      imagen: "",
      activo: true,
    });

    setImageFile(null);
    setEditingProduct(null);
  };

  const handleOpenCreateModal = () => {
    resetForm();
    setShowModal(true);
  };

  const handleOpenEditModal = (product) => {
    setEditingProduct(product);

    setForm({
      nombre: product.nombre || "",
      descripcion: product.descripcion || "",
      precio: product.precio ?? "",
      categoryId: product.category?.id ?? "",
      imagen: product.imagen || "",
      activo: product.activo !== false,
    });

    setImageFile(null);
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    resetForm();
  };

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((current) => ({
      ...current,
      [name]: value,
    }));
  };

  const handleImageChange = (event) => {
    const file = event.target.files?.[0] || null;
    setImageFile(file);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!form.categoryId) {
      alert("Selecciona una categoría.");
      return;
    }

    try {
      setLoading(true);

      let imageUrl = form.imagen;

      if (imageFile) {
        imageUrl = await uploadProductImage(imageFile);
      }

      const productPayload = {
        nombre: form.nombre.trim(),
        descripcion: form.descripcion.trim(),
        precio: Number(form.precio),
        imagen: imageUrl,
        activo: form.activo,
        category: {
          id: Number(form.categoryId),
        },
      };

      if (editingProduct) {
        await updateProduct(editingProduct.id, productPayload);
      } else {
        await createProduct(productPayload);
      }

      await loadData();
      handleCloseModal();

      alert(
        editingProduct
          ? "Producto actualizado correctamente."
          : "Producto registrado correctamente."
      );
    } catch (error) {
      console.error("Error al guardar producto:", error);
      alert(
        editingProduct
          ? "No se pudo actualizar el producto."
          : "No se pudo registrar el producto."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleToggleStatus = async (product) => {
    const action = product.activo === false ? "activar" : "desactivar";

    const confirmed = window.confirm(
      `¿Seguro que deseas ${action} este producto?`
    );

    if (!confirmed) return;

    try {
      await toggleProductStatus(product.id);
      await loadData();
    } catch (error) {
      console.error("Error al cambiar estado:", error);
      alert("No se pudo cambiar el estado del producto.");
    }
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "¿Seguro que deseas eliminar este producto? También se eliminarán sus variantes."
    );

    if (!confirmed) return;

    try {
      await deleteProduct(id);
      await loadData();
      alert("Producto eliminado correctamente.");
    } catch (error) {
      console.error("Error al eliminar producto:", error);
      alert(
        "No se pudo eliminar el producto. Verifica que el backend esté encendido."
      );
    }
  };

  const handleVariants = (productId) => {
    navigate(`/admin/variants/${productId}`);
  };

  return (
    <AdminLayout>
      <div className="admin-page">
        <div className="admin-page-header">
          <div>
            <h1>Productos</h1>
            <p>Gestiona los productos de YG Sports Perú.</p>
          </div>

          <button
            type="button"
            className="admin-primary-btn"
            onClick={handleOpenCreateModal}
          >
            + Nuevo producto
          </button>
        </div>

        <div className="admin-table-card">
          <table className="admin-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Producto</th>
                <th>Categoría</th>
                <th>Precio</th>
                <th>Imagen</th>
                <th>Estado</th>
                <th>Acciones</th>
              </tr>
            </thead>

            <tbody>
              {products.length === 0 ? (
                <tr>
                  <td colSpan="7">No hay productos registrados.</td>
                </tr>
              ) : (
                products.map((product) => (
                  <tr key={product.id}>
                    <td>{product.id}</td>

                    <td>{product.nombre}</td>

                    <td>
                      {product.category?.nombre || "Sin categoría"}
                    </td>

                    <td>
                      S/ {Number(product.precio || 0).toFixed(2)}
                    </td>

                    <td>
                      {product.imagen ? (
                        <img
                          src={product.imagen}
                          alt={product.nombre}
                          className="admin-product-thumb"
                        />
                      ) : (
                        "Sin imagen"
                      )}
                    </td>

                    <td>
                      <span
                        className={
                          product.activo === false
                            ? "status-inactive"
                            : "status-active"
                        }
                      >
                        {product.activo === false ? "Inactivo" : "Activo"}
                      </span>
                    </td>

                    <td>
                      <div className="admin-action-buttons">
                        <button
                          type="button"
                          className="admin-small-btn"
                          onClick={() => handleVariants(product.id)}
                        >
                          Variantes
                        </button>

                        <button
                          type="button"
                          className="admin-small-btn"
                          onClick={() => handleOpenEditModal(product)}
                        >
                          Editar
                        </button>

                        <button
                          type="button"
                          className={
                            product.activo === false
                              ? "admin-activate-btn"
                              : "admin-disable-btn"
                          }
                          onClick={() => handleToggleStatus(product)}
                        >
                          {product.activo === false
                            ? "Activar"
                            : "Desactivar"}
                        </button>

                        <button
                          type="button"
                          className="admin-danger-btn"
                          onClick={() => handleDelete(product.id)}
                        >
                          Eliminar
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {showModal && (
          <div className="admin-modal-overlay">
            <div className="admin-modal">
              <div className="admin-modal-header">
                <h2>
                  {editingProduct ? "Editar producto" : "Nuevo producto"}
                </h2>

                <button type="button" onClick={handleCloseModal}>
                  ×
                </button>
              </div>

              <form className="admin-form" onSubmit={handleSubmit}>
                <label>Imagen</label>

                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                />

                {imageFile && (
                  <p className="admin-file-name">
                    Imagen seleccionada: {imageFile.name}
                  </p>
                )}

                {!imageFile && form.imagen && (
                  <img
                    src={form.imagen}
                    alt="Vista previa"
                    className="admin-product-preview"
                  />
                )}

                <label>Nombre</label>

                <input
                  type="text"
                  name="nombre"
                  value={form.nombre}
                  onChange={handleChange}
                  placeholder="Nombre del producto"
                  required
                />

                <label>Descripción</label>

                <textarea
                  name="descripcion"
                  value={form.descripcion}
                  onChange={handleChange}
                  placeholder="Descripción del producto"
                  required
                />

                <label>Precio</label>

                <input
                  type="number"
                  name="precio"
                  value={form.precio}
                  onChange={handleChange}
                  placeholder="49.90"
                  min="0"
                  step="0.01"
                  required
                />

                <label>Categoría</label>

                <select
                  name="categoryId"
                  value={form.categoryId}
                  onChange={handleChange}
                  required
                >
                  <option value="">
                    Selecciona una categoría
                  </option>

                  {categories.map((category) => (
                    <option key={category.id} value={category.id}>
                      {category.nombre}
                    </option>
                  ))}
                </select>

                <div className="admin-form-actions">
                  <button
                    type="button"
                    onClick={handleCloseModal}
                    disabled={loading}
                  >
                    Cancelar
                  </button>

                  <button
                    type="submit"
                    className="admin-primary-btn"
                    disabled={loading}
                  >
                    {loading
                      ? "Guardando..."
                      : editingProduct
                        ? "Actualizar producto"
                        : "Guardar producto"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </AdminLayout>
  );
}

export default Products;