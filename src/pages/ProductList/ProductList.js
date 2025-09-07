import ProductCard from "../../components/ProductCard/ProductCard.js";
import Home from "../Home/Home.js";
import { useDispatch, useSelector } from "react-redux";
import { addProduct } from "../../slice/cartSlice.js";
import { useLocation } from "react-router-dom";
import "./ProductList.css";

const ProductList = () => {
  const dispatch = useDispatch();
  const products = useSelector((state) => state.products);
  const location = useLocation();
  const showDetails = location.pathname === "/products";

  return (
    <div className={"products-section"}>
      {/* <div className={showDetails ? "products-shop" : "products-section"}> */}
      {!showDetails && <h2>Anpurna Offerings</h2>}
      <div className="products-grid">
        {products?.map((product) => (
          <ProductCard
            addToCart={(item) => {
              dispatch(addProduct(item));
            }}
            product={product}
            key={product.id}
          ></ProductCard>
        ))}
      </div>
    </div>
  );
};

export default ProductList;
