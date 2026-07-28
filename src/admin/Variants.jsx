import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import AdminLayout from "../layouts/AdminLayout.jsx";
import { getProductById } from "../services/productService.js";
import { uploadProductImage } from "../services/uploadService.js";
import {
  createVariant,
  deleteVariant,
  getVariantsByProduct,
  updateVariant,
} from "../services/variantService.js";

function Variants() {
  const { productId } = useParams();
  const navigate = useNavigate();

  const [variants, setVariants] = useState([]);
  const [product, setProduct] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [imageFile, setImageFile] = useState(null);
  const [editingVariant, setEditingVariant] = useState(null);
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    tipo: "",
    manga: "",
    talla: "",
    color: "",
    precio: "",
    stock: "",
    activo: true,
  });

  useEffect(() => {
    if (productId) {
      loadData();
    }
  }, [productId]);

  const loadData = async () => {
    try {
      setLoading(true);

      const [variantsData, productData] = await Promise.all([
        getVariantsByProduct(productId),
        getProductById(productId),
      ]);

      setVariants(Array.isArray(variantsData) ? variantsData : []);
      setProduct(productData);
    } catch (error) {
      console.error("Error al cargar variantes:", error);
      alert("No se pudieron cargar las variantes del producto.");
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setForm({
      tipo: "",
      manga: "",
      talla: "",
      color: "",
      precio: "",
      stock: "",
      activo: true,
    });

    setImageFile(null);
    setEditingVariant(null);
  };

  const handleOpenModal = () => {
    resetForm();
    setShowModal(true);
  };

  const handleOpenEditModal = (variant) => {
    setEditingVariant(variant);

    setForm({
      tipo: variant.tipo || "",
      manga: variant.manga || "",
      talla: variant.talla || "",
      color: variant.color || "",
      precio: variant.precio ?? "",
      stock: variant.stock ?? "",
      activo: variant.activo !== false,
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

    try {
      setLoading(true);

      let imageUrl = editingVariant?.imagen || "";

      if (imageFile) {
        imageUrl = await uploadProductImage(imageFile);
      }

      const payload = {
        tipo: form.tipo,
        manga: form.manga,
        talla: form.talla,
        color: form.color.trim(),
        precio: Number(form.precio),
        stock: Number(form.stock),
        imagen: imageUrl,
        activo: editingVariant
          ? editingVariant.activo !== false
          : true,
        product: {
          id: Number(productId),
        },
      };

      if (editingVariant) {
        await updateVariant(editingVariant.id, payload);
      } else {
        await createVariant(payload);
      }

      await loadData();
      handleCloseModal();

      alert(
        editingVariant
          ? "Variante actualizada correctamente."
          : "Variante registrada correctamente."
      );
    } catch (error) {
      console.error("Error al guardar variante:", error);
      alert("No se pudo guardar la variante.");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "¿Seguro que deseas eliminar esta variante?"
    );

    if (!confirmed) return;

    try {
      await deleteVariant(id);
      await loadData();
      alert("Variante eliminada correctamente.");
    } catch (error) {
      console.error("Error al eliminar variante:", error);
      alert("No se pudo eliminar la variante.");
    }
  };

  return (
    <AdminLayout>
      <div className="admin-page">
        <div className="admin-page-header">
          <div>
            <button
              type="button"
              className="admin-small-btn"
              onClick={() => navigate("/admin/products")}
            >
              ← Volver a productos
            </button>

            <h1>Variantes</h1>

            <p>
              Producto:{" "}
              <strong>{product?.nombre || "Cargando producto..."}</strong>
            </p>
          </div>

          <button
            type="button"
            className="admin-primary-btn"
            onClick={handleOpenModal}
            disabled={!product || loading}
          >
            + Nueva variante
          </button>
        </div>

        <div className="admin-table-card">
          <table className="admin-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Tipo</th>
                <th>Manga</th>
                <th>Talla</th>
                <th>Color</th>
                <th>Precio</th>
                <th>Stock</th>
                <th>Imagen</th>
                <th>Estado</th>
                <th>Acciones</th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="10">Cargando variantes...</td>
                </tr>
              ) : variants.length === 0 ? (
                <tr>
                  <td colSpan="10">
                    Este producto todavía no tiene variantes.
                  </td>
                </tr>
              ) : (
                variants.map((variant) => (
                  <tr key={variant.id}>
                    <td>{variant.id}</td>
                    <td>{variant.tipo}</td>
                    <td>{variant.manga}</td>
                    <td>{variant.talla}</td>
                    <td>{variant.color}</td>
                    <td>
                      S/ {Number(variant.precio || 0).toFixed(2)}
                    </td>
                    <td>{variant.stock}</td>

                    <td>
                      {variant.imagen ? (
                        <img
                          src={variant.imagen}
                          alt={`${variant.tipo} ${variant.talla}`}
                          className="admin-product-thumb"
                        />
                      ) : (
                        "Sin imagen"
                      )}
                    </td>

                    <td>
                      <span
                        className={
                          variant.activo === false
                            ? "status-inactive"
                            : "status-active"
                        }
                      >
                        {variant.activo === false
                          ? "Inactivo"
                          : "Activo"}
                      </span>
                    </td>

                    <td>
                      <div className="admin-action-buttons">
                        <button
                          type="button"
                          className="admin-small-btn"
                          onClick={() => handleOpenEditModal(variant)}
                        >
                          Editar
                        </button>

                        <button
                          type="button"
                          className="admin-danger-btn"
                          onClick={() => handleDelete(variant.id)}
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
                  {editingVariant
                    ? "Editar variante"
                    : "Nueva variante"}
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
                <label>Producto</label>

                <input
                  type="text"
                  value={product?.nombre || ""}
                  disabled
                />

                <label>Tipo</label>

                <select
                  name="tipo"
                  value={form.tipo}
                  onChange={handleChange}
                  required
                >
                  <option value="">Selecciona tipo</option>
                  <option value="Local">Local</option>
                  <option value="Visitante">Visitante</option>
                  <option value="Tercera">Tercera</option>
                  <option value="Entrenamiento">
                    Entrenamiento
                  </option>
                </select>

                <label>Manga</label>

                <select
                  name="manga"
                  value={form.manga}
                  onChange={handleChange}
                  required
                >
                  <option value="">Selecciona manga</option>
                  <option value="Manga corta">
                    Manga corta
                  </option>
                  <option value="Manga larga">
                    Manga larga
                  </option>
                  <option value="Sin manga">
                    Sin manga
                  </option>
                </select>

                <label>Talla</label>

                <select
                  name="talla"
                  value={form.talla}
                  onChange={handleChange}
                  required
                >
                  <option value="">Selecciona talla</option>
                  <option value="XS">XS</option>
                  <option value="S">S</option>
                  <option value="M">M</option>
                  <option value="L">L</option>
                  <option value="XL">XL</option>
                  <option value="XXL">XXL</option>
                </select>

                <label>Color</label>

                <input
                  type="text"
                  name="color"
                  value={form.color}
                  onChange={handleChange}
                  placeholder="Ejemplo: Rojo / Blanco"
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

                <label>Stock</label>

                <input
                  type="number"
                  name="stock"
                  value={form.stock}
                  onChange={handleChange}
                  placeholder="15"
                  min="0"
                  step="1"
                  required
                />

                <label>Imagen de la variante</label>

                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                />

                {editingVariant?.imagen && !imageFile && (
                  <img
                    src={editingVariant.imagen}
                    alt="Imagen actual"
                    className="admin-product-preview"
                  />
                )}

                {imageFile && (
                  <p className="admin-file-name">
                    Nueva imagen seleccionada: {imageFile.name}
                  </p>
                )}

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
                      : editingVariant
                        ? "Actualizar variante"
                        : "Guardar variante"}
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

export default Variants;