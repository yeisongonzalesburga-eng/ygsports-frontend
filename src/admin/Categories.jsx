import { useEffect, useState } from "react";
import AdminLayout from "../layouts/AdminLayout.jsx";
import {
  createCategory,
  deleteCategory,
  getCategories,
  toggleCategoryStatus,
  updateCategory,
} from "../services/categoryService.js";

function Categories() {
  const [categories, setCategories] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    nombre: "",
    descripcion: "",
  });

  useEffect(() => {
    loadCategories();
  }, []);

  const loadCategories = async () => {
    try {
      const data = await getCategories();
      setCategories(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Error al cargar categorías:", error);
      alert("No se pudieron cargar las categorías.");
    }
  };

  const resetForm = () => {
    setForm({
      nombre: "",
      descripcion: "",
    });

    setEditingCategory(null);
  };

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((current) => ({
      ...current,
      [name]: value,
    }));
  };

  const handleOpenCreateModal = () => {
    resetForm();
    setShowModal(true);
  };

  const handleOpenEditModal = (category) => {
    setEditingCategory(category);

    setForm({
      nombre: category.nombre || "",
      descripcion: category.descripcion || "",
    });

    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    resetForm();
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      setLoading(true);

      const payload = {
        nombre: form.nombre.trim(),
        descripcion: form.descripcion.trim(),
      };

      if (editingCategory) {
        await updateCategory(editingCategory.id, payload);
      } else {
        await createCategory(payload);
      }

      await loadCategories();
      handleCloseModal();

      alert(
        editingCategory
          ? "Categoría actualizada correctamente."
          : "Categoría registrada correctamente."
      );
    } catch (error) {
      console.error("Error al guardar categoría:", error);

      alert(
        editingCategory
          ? "No se pudo actualizar la categoría."
          : "No se pudo registrar la categoría."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleToggleStatus = async (category) => {
    const accion = category.activo ? "desactivar" : "activar";

    const confirmed = window.confirm(
      `¿Deseas ${accion} esta categoría?`
    );

    if (!confirmed) return;

    try {
      await toggleCategoryStatus(category.id);
      await loadCategories();

      alert(
        category.activo
          ? "Categoría desactivada correctamente."
          : "Categoría activada correctamente."
      );
    } catch (error) {
      console.error("Error al cambiar estado:", error);
      alert("No se pudo cambiar el estado de la categoría.");
    }
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "¿Seguro que deseas eliminar esta categoría?"
    );

    if (!confirmed) return;

    try {
      await deleteCategory(id);
      await loadCategories();

      alert("Categoría eliminada correctamente.");
    } catch (error) {
      console.error("Error al eliminar categoría:", error);

      alert(
        "No se pudo eliminar la categoría. Puede tener productos asociados."
      );
    }
  };

  return (
    <AdminLayout>
      <div className="admin-page">
        <div className="admin-page-header">
          <div>
            <h1>Categorías</h1>
            <p>Gestiona las categorías principales de la tienda.</p>
          </div>

          <button
            type="button"
            className="admin-primary-btn"
            onClick={handleOpenCreateModal}
          >
            + Nueva categoría
          </button>
        </div>

        <div className="admin-table-card">
          <table className="admin-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Nombre</th>
                <th>Descripción</th>
                <th>Estado</th>
                <th>Acciones</th>
              </tr>
            </thead>

            <tbody>
              {categories.length === 0 ? (
                <tr>
                  <td colSpan="5">
                    No hay categorías registradas.
                  </td>
                </tr>
              ) : (
                categories.map((category) => (
                  <tr key={category.id}>
                    <td>{category.id}</td>
                    <td>{category.nombre}</td>
                    <td>{category.descripcion}</td>

                    <td>
                      <span
                        className={
                          category.activo
                            ? "status-active"
                            : "status-inactive"
                        }
                      >
                        {category.activo ? "Activo" : "Inactivo"}
                      </span>
                    </td>

                    <td>
                      <div className="admin-action-buttons">
                        <button
                          type="button"
                          className="admin-small-btn"
                          onClick={() =>
                            handleOpenEditModal(category)
                          }
                        >
                          Editar
                        </button>

                        <button
                          type="button"
                          className={
                            category.activo
                              ? "admin-disable-btn"
                              : "admin-activate-btn"
                          }
                          onClick={() =>
                            handleToggleStatus(category)
                          }
                        >
                          {category.activo
                            ? "Desactivar"
                            : "Activar"}
                        </button>

                        <button
                          type="button"
                          className="admin-danger-btn"
                          onClick={() =>
                            handleDelete(category.id)
                          }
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
                  {editingCategory
                    ? "Editar categoría"
                    : "Nueva categoría"}
                </h2>

                <button
                  type="button"
                  onClick={handleCloseModal}
                >
                  ×
                </button>
              </div>

              <form
                className="admin-form"
                onSubmit={handleSubmit}
              >
                <label>Nombre</label>

                <input
                  type="text"
                  name="nombre"
                  value={form.nombre}
                  onChange={handleChange}
                  placeholder="Ejemplo: Polos"
                  required
                />

                <label>Descripción</label>

                <textarea
                  name="descripcion"
                  value={form.descripcion}
                  onChange={handleChange}
                  placeholder="Ejemplo: Ropa deportiva para fútbol"
                  required
                />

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
                      : editingCategory
                        ? "Actualizar categoría"
                        : "Guardar categoría"}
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

export default Categories;