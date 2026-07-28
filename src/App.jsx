import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home.jsx";
import Login from "./admin/Login.jsx";
import Dashboard from "./admin/Dashboard.jsx";
import Categories from "./admin/Categories.jsx";
import Products from "./admin/Products.jsx";
import Variants from "./admin/Variants.jsx";
import Orders from "./admin/Orders.jsx";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />

      <Route path="/admin" element={<Login />} />
      <Route path="/admin/dashboard" element={<Dashboard />} />
      <Route path="/admin/categories" element={<Categories />} />
      <Route path="/admin/products" element={<Products />} />

      <Route
        path="/admin/variants/:productId"
        element={<Variants />}
      />

      <Route path="/admin/orders" element={<Orders />} />
    </Routes>
  );
}

export default App;