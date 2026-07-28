import { useEffect, useMemo, useState } from "react";
import CartItem from "./CartItem";
import CheckoutForm from "./CheckoutForm";
import {
  getCart,
  saveCart,
  removeFromCart,
} from "../services/cartService.js";
import "./CartDrawer.css";

function CartDrawer({ open, onClose, onCartChange }) {
  const [cart, setCart] = useState([]);
  const [checkoutOpen, setCheckoutOpen] = useState(false);

  useEffect(() => {
    if (open) {
      setCart(getCart());
    }
  }, [open]);

  const updateCart = (newCart) => {
    setCart(newCart);
    saveCart(newCart);

    if (onCartChange) {
      onCartChange(newCart);
    }
  };

  const handleIncrease = (variantId) => {
    const newCart = cart.map((item) =>
      item.variantId === variantId
        ? {
            ...item,
            quantity: item.quantity + 1,
          }
        : item
    );

    updateCart(newCart);
  };

  const handleDecrease = (variantId) => {
    const newCart = cart.map((item) =>
      item.variantId === variantId
        ? {
            ...item,
            quantity: Math.max(1, item.quantity - 1),
          }
        : item
    );

    updateCart(newCart);
  };

  const handleRemove = (variantId) => {
    const newCart = removeFromCart(variantId);

    setCart(newCart);

    if (onCartChange) {
      onCartChange(newCart);
    }
  };

  const total = useMemo(() => {
    return cart.reduce(
      (sum, item) =>
        sum + Number(item.precio) * Number(item.quantity),
      0
    );
  }, [cart]);

  const handleOpenCheckout = () => {
    if (cart.length === 0) {
      alert("El carrito está vacío.");
      return;
    }

    setCheckoutOpen(true);
  };

  const handleCloseCheckout = () => {
    setCheckoutOpen(false);
  };

  const handleBackToCart = () => {
    setCheckoutOpen(false);
  };

  return (
    <>
      <div
        className={`cart-overlay ${
          open && !checkoutOpen ? "cart-overlay-open" : ""
        }`}
        onClick={onClose}
      />

      <aside
        className={`cart-drawer ${
          open && !checkoutOpen ? "cart-drawer-open" : ""
        }`}
      >
        <div className="cart-drawer-header">
          <h2>Mi carrito</h2>

          <button
            type="button"
            className="cart-close"
            onClick={onClose}
          >
            ×
          </button>
        </div>

        <div className="cart-drawer-body">
          {cart.length === 0 ? (
            <div className="cart-empty">
              <span>🛒</span>
              <p>Tu carrito está vacío.</p>
            </div>
          ) : (
            cart.map((item) => (
              <CartItem
                key={item.variantId}
                item={item}
                onIncrease={handleIncrease}
                onDecrease={handleDecrease}
                onRemove={handleRemove}
              />
            ))
          )}
        </div>

        <div className="cart-drawer-footer">
          <div className="cart-total">
            <span>Total</span>
            <strong>S/ {total.toFixed(2)}</strong>
          </div>

          <button
            type="button"
            className="cart-whatsapp"
            onClick={handleOpenCheckout}
            disabled={cart.length === 0}
          >
            Continuar compra
          </button>
        </div>
      </aside>

      <CheckoutForm
        open={checkoutOpen}
        cart={cart}
        onClose={handleCloseCheckout}
        onBack={handleBackToCart}
      />
    </>
  );
}

export default CartDrawer;