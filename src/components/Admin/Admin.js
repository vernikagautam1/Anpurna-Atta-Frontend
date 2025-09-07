import { useEffect, useState } from "react";
import { API_URL } from "../../api";
import axios from "axios";

const Admin = ({ refreshProducts }) => {
  const [products, setProducts] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    weight: "",
    stock: "",
    image: null,
  });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await axios.get(`${API_URL}/products`);
      setProducts(response.data);
    } catch (error) {
      console.error("Error fetching products:", error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const formDataToSend = new FormData();
      Object.keys(formData).forEach((key) => {
        formDataToSend.append(key, formData[key]);
      });

      if (editingId) {
        await axios.put(`${API_URL}/products/${editingId}`, formDataToSend);
      } else {
        await axios.post(`${API_URL}/products`, formDataToSend);
      }

      setFormData({
        name: "",
        description: "",
        price: "",
        weight: "",
        stock: "",
        image: null,
      });
      setEditingId(null);
      fetchProducts();
      refreshProducts();
      alert(editingId ? "Product updated!" : "Product added!");
    } catch (error) {
      console.error("Error saving product:", error);
      alert("Error saving product");
    }
  };

  const handleEdit = (product) => {
    setFormData({
      name: product.name,
      description: product.description,
      price: product.price,
      weight: product.weight,
      stock: product.stock,
      image: null,
    });
    setEditingId(product._id);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      try {
        await axios.delete(`${API_URL}/products/${id}`);
        fetchProducts();
        refreshProducts();
        alert("Product deleted!");
      } catch (error) {
        console.error("Error deleting product:", error);
        alert("Error deleting product");
      }
    }
  };

  return (
    <div className="">
      <div className="">
        <div className="admin-header">
          <h2>Admin Panel</h2>
        </div>

        <form onSubmit={handleSubmit} className="admin-form">
          <h3>{editingId ? "Edit Product" : "Add New Product"}</h3>
          <div className="form-row">
            <input
              type="text"
              placeholder="Product Name"
              required
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
            />
            <input
              type="text"
              placeholder="Weight (e.g., 1 KG)"
              required
              value={formData.weight}
              onChange={(e) =>
                setFormData({ ...formData, weight: e.target.value })
              }
            />
          </div>
          <textarea
            placeholder="Product Description"
            required
            value={formData.description}
            onChange={(e) =>
              setFormData({ ...formData, description: e.target.value })
            }
          />
          <div className="form-row">
            <input
              type="number"
              placeholder="Price (₹)"
              required
              step="0.01"
              value={formData.price}
              onChange={(e) =>
                setFormData({ ...formData, price: e.target.value })
              }
            />
            <input
              type="number"
              placeholder="Stock Quantity"
              required
              value={formData.stock}
              onChange={(e) =>
                setFormData({ ...formData, stock: e.target.value })
              }
            />
          </div>
          <input
            type="file"
            accept="image/*"
            onChange={(e) =>
              setFormData({ ...formData, image: e.target.files[0] })
            }
          />
          <button type="submit" className="submit-btn">
            {editingId ? "Update Product" : "Add Product"}
          </button>
          {editingId && (
            <button
              type="button"
              onClick={() => {
                setEditingId(null);
                setFormData({
                  name: "",
                  description: "",
                  price: "",
                  weight: "",
                  stock: "",
                  image: null,
                });
              }}
            >
              Cancel Edit
            </button>
          )}
        </form>

        <div className="admin-product-list">
          <h3>Existing Products</h3>
          {products.map((product) => (
            <div key={product._id} className="admin-product-row">
              <span>
                {product.name} - ₹{product.price} ({product.weight})
              </span>
              <div>
                <button
                  onClick={() => handleEdit(product)}
                  className="edit-btn"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(product._id)}
                  className="delete-btn"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Admin;
