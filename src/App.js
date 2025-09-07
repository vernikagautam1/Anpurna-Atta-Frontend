import React, { useEffect } from "react";
import axios from "axios";
import Header from "./components/Header/Header";
import Cart from "./components/Cart/Cart";
import Checkout from "./components/Checkout/Checkout";
import { useSelector, useDispatch } from "react-redux";
import { setProducts } from "./slice/productsSlice";
import {
  addProduct,
  removeProduct,
  clearCart,
  removeProductFromCart,
} from "./slice/cartSlice";
import AppRoutes from "./routes";
import { API_URL } from "./api";
import { toggleCart, toggleCheckout, closeAll } from "./slice/uiSlice";
import "./styles/App.css";
import Footer from "./components/Footer/Footer";
import ContactForm from "./components/ContactForm/ContactForm";
import ProductList from "./pages/ProductList/ProductList";

const App = () => {
  const cartItems = useSelector((state) => state.cart);
  const { showCart, showCheckout } = useSelector((state) => state.ui);
  const dispatch = useDispatch();

  const fetchProducts = async () => {
    try {
      const res = await axios.get(`${API_URL}/products`);
      dispatch(setProducts(res.data));
    } catch (error) {
      console.error("Error fetching products:", error);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleOrderComplete = () => {
    dispatch(clearCart());
    dispatch(closeAll());
    fetchProducts();
  };

  const loadSampleData = async () => {
    try {
      await axios.post(`${API_URL}/seed`);
      fetchProducts();
      // alert("Sample data loaded!");
    } catch (e) {
      // alert("Failed to load sample data.");
    }
  };

  return (
    <div className="App">
      <Header
        cartItems={cartItems}
        toggleShop={() => window.location.replace("/products")}
        toggleCart={() => dispatch(toggleCart(!showCart))}
        toggleAdmin={() => window.location.replace("/admin")}
        loadSampleData={loadSampleData}
      />

      <AppRoutes />

      <Footer />

      {showCart && (
        <Cart
          cartItems={cartItems}
          add={(id) => dispatch(addProduct(id))}
          remove={(id) => dispatch(removeProduct(id))}
          removeFromCart={(id) => dispatch(removeProductFromCart(id))}
          onCheckout={() => {
            dispatch(toggleCart(false));
            dispatch(toggleCheckout(true));
          }}
          onClose={() => dispatch(toggleCart(false))}
        />
      )}

      {showCheckout && (
        <Checkout
          cartItems={cartItems}
          onOrderComplete={handleOrderComplete}
          onClose={() => dispatch(toggleCheckout(false))}
        />
      )}
    </div>
  );
};

export default App;
