import { useEffect, useState } from "react";
import { getActiveCategories } from "../services/categoryService";
import { getActiveProducts } from "../services/productService";

import Navbar from "../components/Navbar.jsx";
import Hero from "../components/Hero.jsx";
import CategorySection from "../components/CategorySection.jsx";
import ProductSection from "../components/ProductSection.jsx";
import ProductQuickView from "../components/ProductQuickView.jsx";
import Footer from "../components/Footer.jsx";

function Home() {
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);

  useEffect(() => {
    loadHomeData();
  }, []);

  const loadHomeData = async () => {
    const cats = await getActiveCategories();
    const prods = await getActiveProducts();

    setCategories(cats);
    setProducts(prods);
  };

  return (
    <div className="app">
      <Navbar />
      <Hero />

      <CategorySection categories={categories} />

      <ProductSection
        products={products}
        onSelectProduct={setSelectedProduct}
      />

      <Footer />

      <ProductQuickView
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </div>
  );
}

export default Home;