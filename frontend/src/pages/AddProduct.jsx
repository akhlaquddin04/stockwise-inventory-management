import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import toast from "react-hot-toast";
import { productService } from "../services/api";
import ProductForm from "../components/ProductForm";

const AddProduct = () => {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (formData) => {
    setLoading(true);
    try {
      await productService.create(formData);
      toast.success("Product created successfully!");
      navigate("/products");
    } catch (e) {
      toast.error(e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fade-in">
      <div className="page-header">
        <div>
          <h1 className="page-title">Add Product</h1>
          <p className="page-subtitle">Add a new item to your inventory</p>
        </div>
        <Link to="/products" className="btn btn-ghost">
          <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path d="M19 12H5M12 19l-7-7 7-7" />
          </svg>
          Back
        </Link>
      </div>

      <div className="card" style={{ maxWidth: 760 }}>
        <ProductForm onSubmit={handleSubmit} loading={loading} />
      </div>
    </div>
  );
};

export default AddProduct;
