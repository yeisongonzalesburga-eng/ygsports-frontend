import { useMemo, useState } from "react";
import "./CheckoutForm.css";

function CheckoutForm({
  open,
  cart,
  onClose,
  onBack,
}) {
  const [form, setForm] = useState({
    nombres: "",
    telefono: "",
    dni: "",
    correo: "",
    tipoEntrega: "delivery",
    distrito: "",
    direccion: "",
    referencia: "",
    metodoPago: "yape",
    observaciones: "",
  });

  const total = useMemo(() => {
    return cart.reduce(
      (sum, item) =>
        sum +
        Number(item.precio) *
          Number(item.quantity),
      0
    );
  }, [cart]);

  if (!open) return null;

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((current) => ({
      ...current,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!form.nombres.trim()) {
      alert("Ingrese sus nombres y apellidos.");
      return;
    }

    if (!form.telefono.trim()) {
      alert("Ingresa tu teléfono.");
      return;
    }

    if (
      form.tipoEntrega === "delivery" &&
      (!form.distrito.trim() ||
        !form.direccion.trim())
    ) {
      alert(
        "Completa el distrito y la dirección."
      );
      return;
    }

    const products = cart
      .map(
        (item, index) =>
          `${index + 1}. ${item.nombre}\n` +
          `Tipo: ${
            item.tipo || "No especificado"
          }\n` +
          `Manga: ${
            item.manga || "No especificado"
          }\n` +
          `Talla: ${
            item.talla || "No especificada"
          }\n` +
          `Cantidad: ${item.quantity}\n` +
          `Precio: S/ ${Number(
            item.precio
          ).toFixed(2)}\n` +
          `Subtotal: S/ ${(
            Number(item.precio) *
            Number(item.quantity)
          ).toFixed(2)}`
      )
      .join("\n\n");

    const deliveryDetails =
      form.tipoEntrega === "delivery"
        ? `Distrito: ${form.distrito}\n` +
          `Dirección: ${form.direccion}\n` +
          `Referencia: ${
            form.referencia ||
            "No especificada"
          }\n`
        : "Modalidad: Recojo en tienda\n";

    const message =
      `Hola, quiero realizar un pedido:\n\n` +
      `DATOS DEL CLIENTE\n` +
      `Nombre: ${form.nombres}\n` +
      `Teléfono: ${form.telefono}\n` +
      `DNI: ${
        form.dni || "No especificado"
      }\n` +
      `Correo: ${
        form.correo || "No especificado"
      }\n\n` +
      `ENTREGA\n` +
      `Tipo: ${
        form.tipoEntrega === "delivery"
          ? "Delivery"
          : "Recojo en tienda"
      }\n` +
      `${deliveryDetails}\n` +
      `MÉTODO DE PAGO\n` +
      `${form.metodoPago}\n\n` +
      `PRODUCTOS\n\n` +
      `${products}\n\n` +
      `TOTAL: S/ ${total.toFixed(2)}\n\n` +
      `OBSERVACIONES\n` +
      `${
        form.observaciones ||
        "Sin observaciones"
      }`;

    window.open(
      `https://wa.me/51991239017?text=${encodeURIComponent(
        message
      )}`,
      "_blank"
    );
  };

  return (
    <div
      className="checkout-overlay"
      onClick={onClose}
    >
      <div
        className="checkout-modal"
        onClick={(event) =>
          event.stopPropagation()
        }
      >
        <div className="checkout-header">
          <div>
            <span className="checkout-step">
              Finalizar compra
            </span>

            <h2>Datos del pedido</h2>
          </div>

          <button
            type="button"
            className="checkout-close"
            onClick={onClose}
          >
            ×
          </button>
        </div>

        <form
          className="checkout-content"
          onSubmit={handleSubmit}
        >
          <div className="checkout-form-section">
            <h3>Datos personales</h3>

            <div className="checkout-grid">
              <div className="checkout-field checkout-field-full">
                <label>
                  Nombres y apellidos *
                </label>

                <input
                  type="text"
                  name="nombres"
                  value={form.nombres}
                  onChange={handleChange}
                  placeholder="Ej. Nombre..Apellidos"
                />
              </div>

              <div className="checkout-field">
                <label>Teléfono *</label>

                <input
                  type="tel"
                  name="telefono"
                  value={form.telefono}
                  onChange={handleChange}
                  placeholder="Ingrese Su # De Celular"
                />
              </div>

              <div className="checkout-field">
                <label>DNI</label>

                <input
                  type="text"
                  name="dni"
                  value={form.dni}
                  onChange={handleChange}
                  maxLength="8"
                  placeholder="Ingrese Su DNI"
                />
              </div>

              <div className="checkout-field checkout-field-full">
                <label>Correo electrónico</label>

                <input
                  type="email"
                  name="correo"
                  value={form.correo}
                  onChange={handleChange}
                  placeholder="Ingrese su correo Electronico"
                />
              </div>
            </div>
          </div>

          <div className="checkout-form-section">
            <h3>Tipo de entrega</h3>

            <div className="checkout-options">
              <label
                className={
                  form.tipoEntrega ===
                  "delivery"
                    ? "checkout-option active"
                    : "checkout-option"
                }
              >
                <input
                  type="radio"
                  name="tipoEntrega"
                  value="delivery"
                  checked={
                    form.tipoEntrega ===
                    "delivery"
                  }
                  onChange={handleChange}
                />

                Delivery
              </label>

              <label
                className={
                  form.tipoEntrega ===
                  "recojo"
                    ? "checkout-option active"
                    : "checkout-option"
                }
              >
                <input
                  type="radio"
                  name="tipoEntrega"
                  value="recojo"
                  checked={
                    form.tipoEntrega ===
                    "recojo"
                  }
                  onChange={handleChange}
                />

                Recojo en tienda
              </label>
            </div>

            {form.tipoEntrega ===
              "delivery" && (
              <div className="checkout-grid">
                <div className="checkout-field">
                  <label>Distrito *</label>

                  <input
                    type="text"
                    name="distrito"
                    value={form.distrito}
                    onChange={handleChange}
                    placeholder="Ej. San Miguel"
                  />
                </div>

                <div className="checkout-field">
                  <label>Dirección *</label>

                  <input
                    type="text"
                    name="direccion"
                    value={form.direccion}
                    onChange={handleChange}
                    placeholder="Av., calle, número"
                  />
                </div>

                <div className="checkout-field checkout-field-full">
                  <label>Referencia</label>

                  <input
                    type="text"
                    name="referencia"
                    value={form.referencia}
                    onChange={handleChange}
                    placeholder="Cerca de..."
                  />
                </div>
              </div>
            )}
          </div>

          <div className="checkout-form-section">
            <h3>Método de pago</h3>

            <select
              name="metodoPago"
              value={form.metodoPago}
              onChange={handleChange}
            >
              <option value="Yape">
                Yape
              </option>

              <option value="Plin">
                Plin
              </option>

              <option value="Transferencia bancaria">
                Transferencia bancaria
              </option>

              {form.tipoEntrega ===
                "recojo" && (
                <option value="Efectivo">
                  Efectivo
                </option>
              )}
            </select>
          </div>

          <div className="checkout-form-section">
            <h3>Observaciones</h3>

            <textarea
              name="observaciones"
              value={form.observaciones}
              onChange={handleChange}
              rows="4"
              placeholder="Ej. Estampar número 10, empaque para regalo..."
            />
          </div>

          <div className="checkout-summary">
            <span>Total del pedido</span>

            <strong>
              S/ {total.toFixed(2)}
            </strong>
          </div>

          <div className="checkout-actions">
            <button
              type="button"
              className="checkout-back"
              onClick={onBack}
            >
              Volver al carrito
            </button>

            <button
              type="submit"
              className="checkout-submit"
            >
              Enviar pedido por WhatsApp
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default CheckoutForm;