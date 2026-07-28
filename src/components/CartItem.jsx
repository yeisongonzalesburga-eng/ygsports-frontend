import "./CartItem.css";

function CartItem({
  item,
  onIncrease,
  onDecrease,
  onRemove,
}) {
  return (
    <div className="cart-item">
      <img
        src={item.imagen}
        alt={item.nombre}
        className="cart-item-image"
      />

      <div className="cart-item-info">
        <h4>{item.nombre}</h4>

        <p>
          {item.tipo} • {item.manga}
        </p>

        <p>Talla: {item.talla}</p>

        <strong>
          S/ {Number(item.precio).toFixed(2)}
        </strong>

        <div className="cart-item-qty">
          <button
            type="button"
            onClick={() => onDecrease(item.variantId)}
          >
            −
          </button>

          <span>{item.quantity}</span>

          <button
            type="button"
            onClick={() => onIncrease(item.variantId)}
          >
            +
          </button>
        </div>

        <button
          className="cart-remove"
          type="button"
          onClick={() => onRemove(item.variantId)}
        >
          Eliminar
        </button>
      </div>
    </div>
  );
}

export default CartItem;