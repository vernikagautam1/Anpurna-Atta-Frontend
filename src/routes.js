import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home/Home.js";
import ProductList from "./pages/ProductList/ProductList.js";
import AdminPage from "./pages/AdminPage/AdminPage.js";
import ContactForm from "./components/ContactForm/ContactForm.js";

const AppRoutes = () => (
  <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/products" element={<ProductList />} />
    <Route path="/contact" element={<ContactForm />} />

    <Route path="/admin" element={<AdminPage />} />
  </Routes>
);

export default AppRoutes;
