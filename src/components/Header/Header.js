import React from "react";
import { Link } from "react-router-dom";

const Header = ({ cartItems, toggleCart, loadSampleData, toggleShop }) => {
  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <header className="header">
      <div className="container">
        <Link to="/" style={{ textDecoration: "none", color: "inherit" }}>
          {/* 🌾 Anpurna */}
          <img
            src="/images/SS_AttaLogo.png"
            alt="Anpurna Logo"
            className="logo-img"
          />
        </Link>

        <nav className="nav">
          {/* <button
            onClick={() => {
              navigate("/products");
              // loadSampleData()
            }}
            className="sample-btn"
          >
            Load Sample Products
          </button> */}

          {/* <button onClick={() => navigate("/admin")} className="admin-btn">
            Admin
          </button> */}
          <button onClick={toggleShop} className="cart-btn">
            🛒 Shop
          </button>
          <button onClick={toggleCart} className="cart-btn">
            🛒 Cart ({cartCount})
          </button>
        </nav>
      </div>
    </header>
  );
};

export default Header;
