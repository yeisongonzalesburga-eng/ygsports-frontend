const CART_KEY = "ygsports_cart";

const notifyCartUpdated = () => {
  window.dispatchEvent(new Event("cartUpdated"));
};

export const getCart = () => {
  try {
    const cart = localStorage.getItem(CART_KEY);
    return cart ? JSON.parse(cart) : [];
  } catch (error) {
    console.error("Error al leer el carrito:", error);
    return [];
  }
};

export const saveCart = (cart) => {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  notifyCartUpdated();
};

export const addToCart = (item) => {
  const cart = getCart();

  const existingIndex = cart.findIndex(
    (cartItem) => cartItem.variantId === item.variantId
  );

  if (existingIndex >= 0) {
    cart[existingIndex].quantity += item.quantity;
  } else {
    cart.push(item);
  }

  saveCart(cart);
  return cart;
};

export const removeFromCart = (variantId) => {
  const cart = getCart().filter(
    (item) => item.variantId !== variantId
  );

  saveCart(cart);
  return cart;
};

export const clearCart = () => {
  localStorage.removeItem(CART_KEY);
  notifyCartUpdated();
};