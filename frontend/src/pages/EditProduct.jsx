import React, { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import toast from "react-hot-toast";
import { productService } from "../services/api";
import ProductForm from "../components/ProductForm";

const EditProduct = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await productService.getById(id);
        setProduct(res.data.data);
      } catch (e) {
        toast.error("Product not found");
        navigate("/products");
      } finally {
        setFetching(false);
      }
    };
    fetchProduct();
  }, [id, navigate]);

  const handleSubmit = async (formData) => {
    setLoading(true);
    try {
      await productService.update(id, formData);
      toast.success("Product updated!");
      navigate(`/products/${id}`);
    } catch (e) {
      toast.error(e.message);
    } finally {
      setLoading(false);
    }
  };

  if (fetching) return <div className="spinner-wrapper"><div className="spinner" /></div>;

  return (
    <div className="fade-in">
      <div className="page-header">
        <div>
          <h1 className="page-title">Edit Product</h1>
          <p className="page-subtitle">{product?.name}</p>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <Link to={`/products/${id}`} className="btn btn-ghost">
            <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M19 12H5M12 19l-7-7 7-7" />
            </svg>
            Cancel
          </Link>
        </div>
      </div>

      <div className="card" style={{ maxWidth: 760 }}>
        <ProductForm initialData={product} onSubmit={handleSubmit} loading={loading} />
      </div>
    </div>
  );
};

export default EditProduct;
