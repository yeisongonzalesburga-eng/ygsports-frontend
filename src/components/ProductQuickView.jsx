import { useEffect, useMemo, useState } from "react";
import { getVariantsByProduct } from "../services/variantService.js";
import { addToCart } from "../services/cartService.js";
import "./ProductQuickView.css";

function ProductQuickView({ product, onClose }) {
  const [variants, setVariants] = useState([]);
  const [selectedType, setSelectedType] = useState("");
  const [selectedSleeve, setSelectedSleeve] = useState("");
  const [selectedSize, setSelectedSize] = useState("");
  const [selectedVariant, setSelectedVariant] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!product?.id) {
      setVariants([]);
      setSelectedType("");
      setSelectedSleeve("");
      setSelectedSize("");
      setSelectedVariant(null);
      setQuantity(1);
      return;
    }

    const loadVariants = async () => {
      try {
        setLoading(true);

        const data = await getVariantsByProduct(product.id);

        const activeVariants = Array.isArray(data)
          ? data.filter(
              (variant) =>
                variant.activo !== false &&
                Number(variant.stock) > 0
            )
          : [];

        setVariants(activeVariants);

        // No seleccionar automáticamente la primera variante.
        setSelectedType("");
        setSelectedSleeve("");
        setSelectedSize("");
        setSelectedVariant(null);
        setQuantity(1);
      } catch (error) {
        console.error("Error al cargar variantes:", error);

        setVariants([]);
        setSelectedType("");
        setSelectedSleeve("");
        setSelectedSize("");
        setSelectedVariant(null);
        setQuantity(1);
      } finally {
        setLoading(false);
      }
    };

    loadVariants();
  }, [product]);

  const types = useMemo(() => {
    return [
      ...new Set(
        variants
          .map((variant) => variant.tipo)
          .filter(Boolean)
      ),
    ];
  }, [variants]);

  const availableSleeves = useMemo(() => {
    if (!selectedType) return [];

    return [
      ...new Set(
        variants
          .filter(
            (variant) =>
              variant.tipo === selectedType
          )
          .map((variant) => variant.manga)
          .filter(Boolean)
      ),
    ];
  }, [variants, selectedType]);

  const availableSizes = useMemo(() => {
    if (!selectedType || !selectedSleeve) {
      return [];
    }

    return [
      ...new Set(
        variants
          .filter(
            (variant) =>
              variant.tipo === selectedType &&
              variant.manga === selectedSleeve
          )
          .map((variant) => variant.talla)
          .filter(Boolean)
      ),
    ];
  }, [variants, selectedType, selectedSleeve]);

  if (!product) return null;

  const currentImage =
    selectedVariant?.imagen || product.imagen;

  const currentPrice =
    selectedVariant?.precio ?? product.precio;

  const currentStock = selectedVariant
    ? Number(selectedVariant.stock || 0)
    : 0;

  const selectType = (type) => {
    setSelectedType(type);
    setSelectedSleeve("");
    setSelectedSize("");
    setSelectedVariant(null);
    setQuantity(1);
  };

  const selectSleeve = (sleeve) => {
    setSelectedSleeve(sleeve);
    setSelectedSize("");
    setSelectedVariant(null);
    setQuantity(1);
  };

  const selectSize = (size) => {
    const variant = variants.find(
      (item) =>
        item.tipo === selectedType &&
        item.manga === selectedSleeve &&
        item.talla === size
    );

    setSelectedSize(size);
    setSelectedVariant(variant || null);
    setQuantity(1);
  };

  const decreaseQuantity = () => {
    setQuantity((current) =>
      Math.max(1, current - 1)
    );
  };

  const increaseQuantity = () => {
    if (!selectedVariant) return;

    setQuantity((current) =>
      Math.min(currentStock, current + 1)
    );
  };

  const handleAddToCart = () => {
    if (!selectedVariant) {
      alert(
        "Selecciona el tipo de camiseta, manga y talla."
      );
      return;
    }

    addToCart({
      variantId: selectedVariant.id,
      productId: product.id,
      nombre: product.nombre,
      imagen:
        selectedVariant.imagen || product.imagen,
      tipo: selectedVariant.tipo,
      manga: selectedVariant.manga,
      talla: selectedVariant.talla,
      color: selectedVariant.color,
      precio: Number(currentPrice),
      stock: currentStock,
      quantity,
    });

    alert("Producto agregado al carrito.");
  };

  const handleWhatsApp = () => {
    if (!selectedVariant) {
      alert(
        "Selecciona el tipo de camiseta, manga y talla."
      );
      return;
    }

    const message =
      `Hola, quiero comprar:%0A%0A` +
      `Producto: ${encodeURIComponent(
        product.nombre
      )}%0A` +
      `Tipo: ${encodeURIComponent(
        selectedVariant.tipo || "No especificado"
      )}%0A` +
      `Manga: ${encodeURIComponent(
        selectedVariant.manga || "No especificada"
      )}%0A` +
      `Talla: ${encodeURIComponent(
        selectedVariant.talla || "No especificada"
      )}%0A` +
      `Color: ${encodeURIComponent(
        selectedVariant.color || "No especificado"
      )}%0A` +
      `Cantidad: ${quantity}%0A` +
      `Precio unitario: S/ ${Number(
        currentPrice
      ).toFixed(2)}%0A` +
      `Total: S/ ${(
        Number(currentPrice) * quantity
      ).toFixed(2)}`;

    window.open(
      `https://wa.me/51991239017?text=${message}`,
      "_blank"
    );
  };

  return (
    <div
      className="product-overlay"
      onClick={onClose}
    >
      <div
        className="product-quick"
        onClick={(event) =>
          event.stopPropagation()
        }
      >
        <button
          type="button"
          className="product-quick-close"
          onClick={onClose}
          aria-label="Cerrar"
        >
          ×
        </button>

        <div className="product-left">
          {currentImage ? (
            <img
              src={currentImage}
              alt={product.nombre}
              onError={(event) => {
                if (
                  product.imagen &&
                  event.currentTarget.src !==
                    product.imagen
                ) {
                  event.currentTarget.src =
                    product.imagen;
                }
              }}
            />
          ) : (
            <div className="product-no-image">
              Sin imagen
            </div>
          )}
        </div>

        <div className="product-right">
          <h1 className="product-title">
            {product.nombre}
          </h1>

          <p>{product.descripcion}</p>

          <div className="product-price">
            S/ {Number(currentPrice || 0).toFixed(2)}
          </div>

          {loading && (
            <p>Cargando variantes...</p>
          )}

          {!loading && variants.length === 0 && (
            <p className="stock-low">
              Este producto no tiene variantes
              disponibles.
            </p>
          )}

          {!loading &&
            variants.length > 0 &&
            !selectedVariant && (
              <p className="variant-message">
                Selecciona tipo, manga y talla para
                continuar.
              </p>
            )}

          {types.length > 0 && (
            <>
              <div className="option-title">
                Tipo de camiseta
              </div>

              <div className="option-list">
                {types.map((type) => (
                  <button
                    key={type}
                    type="button"
                    className={
                      selectedType === type
                        ? "option-selected"
                        : ""
                    }
                    onClick={() =>
                      selectType(type)
                    }
                  >
                    {type}
                  </button>
                ))}
              </div>
            </>
          )}

          {selectedType &&
            availableSleeves.length > 0 && (
              <>
                <div className="option-title">
                  Manga
                </div>

                <div className="option-list">
                  {availableSleeves.map(
                    (sleeve) => (
                      <button
                        key={sleeve}
                        type="button"
                        className={
                          selectedSleeve === sleeve
                            ? "option-selected"
                            : ""
                        }
                        onClick={() =>
                          selectSleeve(sleeve)
                        }
                      >
                        {sleeve}
                      </button>
                    )
                  )}
                </div>
              </>
            )}

          {selectedType &&
            selectedSleeve &&
            availableSizes.length > 0 && (
              <>
                <div className="option-title">
                  Talla
                </div>

                <div className="option-list">
                  {availableSizes.map((size) => (
                    <button
                      key={size}
                      type="button"
                      className={
                        selectedSize === size
                          ? "option-selected"
                          : ""
                      }
                      onClick={() =>
                        selectSize(size)
                      }
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </>
            )}

          {selectedVariant && (
            <>
              <p
                className={
                  currentStock <= 3
                    ? "stock-low"
                    : "stock-ok"
                }
              >
                {currentStock <= 3
                  ? `Últimas ${currentStock} unidades`
                  : `Stock disponible: ${currentStock} unidades`}
              </p>

              <div className="option-title">
                Cantidad
              </div>

              <div className="qty">
                <button
                  type="button"
                  onClick={decreaseQuantity}
                  disabled={quantity <= 1}
                >
                  −
                </button>

                <strong>{quantity}</strong>

                <button
                  type="button"
                  onClick={increaseQuantity}
                  disabled={
                    quantity >= currentStock
                  }
                >
                  +
                </button>
              </div>
            </>
          )}

          <button
            type="button"
            className="cart-btn"
            onClick={handleAddToCart}
            disabled={
              !selectedVariant ||
              currentStock === 0
            }
          >
            Agregar al carrito
          </button>

          <button
            type="button"
            className="whatsapp-btn"
            onClick={handleWhatsApp}
            disabled={
              !selectedVariant ||
              currentStock === 0
            }
          >
            Comprar por WhatsApp
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductQuickView;