import { useEffect, useState } from "react";
import { FaShoppingCart } from "react-icons/fa";
import { getCart } from "../services/cartService.js";
import CartDrawer from "./CartDrawer";

function Navbar() {
  const [cartOpen, setCartOpen] = useState(false);
  const [cart, setCart] = useState([]);

  useEffect(() => {
    setCart(getCart());

    const updateCart = () => {
      setCart(getCart());
    };

    window.addEventListener("cartUpdated", updateCart);

    return () => {
      window.removeEventListener("cartUpdated", updateCart);
    };
  }, []);

  const cartCount = cart.reduce(
    (total, item) => total + Number(item.quantity),
    0
  );

  return (
    <>
      <header className="navbar">
        <div className="logo">
          YG<span>Sports</span>
        </div>

        <nav>
          <a href="#inicio">Inicio</a>
          <a href="#categorias">Categorías</a>
          <a href="#productos">Productos</a>
          <a href="#contacto">Contacto</a>
        </nav>

        <div className="navbar-actions">
          <button
            type="button"
            className="cart-icon"
            onClick={() => setCartOpen(true)}
          >
            <FaShoppingCart />
            <span className="cart-count">{cartCount}</span>
          </button>

          <a
            className="whatsapp"
            href="https://wa.me/51991239017"
            target="_blank"
            rel="noreferrer"
          >
            WhatsApp
          </a>
        </div>
      </header>

      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        onCartChange={setCart}
      />
    </>
  );
}

export default Navbar;