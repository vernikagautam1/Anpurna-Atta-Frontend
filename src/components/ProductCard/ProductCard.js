import React, { useState } from "react";
import { API_URL } from "../../api";
import { useLocation } from "react-router-dom";
import "./ProductCard.css";
const ProductCard = ({ product, addToCart }) => {
  const location = useLocation();
  const showDetails = location.pathname === "/products";

  const packOptions = [
    { weight: "5kg", price: product?.price },
    { weight: "10kg", price: product?.price * 2 - 20 },
  ];
  const [selectedPack, setSelectedPack] = useState(packOptions[0]);

  const galleryImages = [
    "/images/Atta-new.png",
    "/images/Atta-pic.jpeg",
    // `${API_URL.replace("/api", "")}/uploads/${product?.image}`,
    // "/images/Atta-Description.jpeg",
    "/images/AttaLogo2.png",
    "/images/NutritionalInfo.png",
    "/images/Fssai.png",
    "/images/Iso.png",
  ];
  const [currentImage, setCurrentImage] = useState(0);

  return (
    <div className="product-card premium-card">
      {/* LEFT - Gallery */}
      <div className="product-gallery">
        <div className="main-image">
          <img src={galleryImages[currentImage]} alt={product?.name} />
        </div>
        <div className="thumbnail-row">
          {galleryImages.map((img, idx) => (
            <img
              key={idx}
              src={img}
              alt={`thumb-${idx}`}
              className={`thumbnail ${currentImage === idx ? "active" : ""}`}
              onClick={() => setCurrentImage(idx)}
            />
          ))}
        </div>
      </div>

      {/* RIGHT - Info */}
      <div className="product-info">
        <h3>{product?.name}</h3>
        <h4>{product?.ShortDesc}</h4>

        <p className="description">{product?.description}</p>

        {/* Highlights */}
        <div className="usp-row">
          <span>🌾 100% Whole Wheat</span>
          <span>❌ No Maida</span>
          <span>🛡️ Nutrition Lock</span>
          <span>🍪 Softer Rotis</span>
        </div>

        {/* Ingredients */}
        <div className="ingredients-box">
          <h4>Ingredients</h4>
          <p>100% Whole Wheat. No preservatives, no additives.</p>
        </div>

        {/* Pack Size Selector */}
        <div className="pack-selector">
          {packOptions.map((pack) => (
            <button
              key={pack.weight}
              className={`pack-btn ${
                selectedPack.weight === pack.weight ? "active" : ""
              }`}
              onClick={() => setSelectedPack(pack)}
            >
              {pack.weight}
            </button>
          ))}
        </div>

        {/* Price + Add to Cart */}
        <div className="product-footer">
          <span className="price">₹{selectedPack.price}</span>
          <button
            onClick={() =>
              addToCart({
                ...product,
                weight: selectedPack.weight,
                price: selectedPack.price,
              })
            }
            disabled={product?.stock === 0}
            className="add-to-cart-btn"
          >
            {product?.stock === 0 ? "Out of Stock" : "Add to Cart"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
