import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axiosInstance from "../api/axios";
import Navbar from "../components/Navbar";
import Loading from "../components/Loading";
import "../styles/productDetail.css";

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await axiosInstance.get(`/products/${id}`);
        setProduct(response.data);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  if (loading) {
    return (
      <div className="product-page-wrapper">
        <Navbar />
        <div className="product-detail-container">
          <Loading type="spinner" />
        </div>
      </div>
    );
  }

  return (
    <div className="product-page-wrapper">
      <Navbar />
      <div className="product-detail-container">
        <button className="back-btn" onClick={() => navigate(-1)}>
          ← Back
        </button>
        <div className="product-main-card">
          <div className="product-visuals">
            <div className="image-main">
              <img src={product.thumbnail} alt={product.title} />
            </div>
            <div className="action-bar-compact">
              <div className="price-tag-group">
                <span className="current-price">₹{product.price}</span>
                <span className="discount-pill">
                  -{product.discountPercentage}%
                </span>
              </div>
              <button className="buy-btn-sm">Add to Cart</button>
            </div>
            <div className="badge-row">
              <span className="status-badge">{product.availabilityStatus}</span>
              <span className="rating-badge">★ {product.rating}</span>
            </div>
          </div>
          <div className="product-info-side">
            <div className="info-header">
              <span className="category-tag">{product.category}</span>
              <h1 className="product-title">{product.title}</h1>
              <p className="brand-name">
                Brand: <strong>{product.brand}</strong> | SKU: {product.sku}
              </p>
            </div>
            <p className="description-text">{product.description}</p>
            <div className="specs-grid">
              <div className="spec-item">
                <label>Shipping</label>
                <p>{product.shippingInformation}</p>
              </div>
              <div className="spec-item">
                <label>Warranty</label>
                <p>{product.warrantyInformation}</p>
              </div>
              <div className="spec-item">
                <label>Return Policy</label>
                <p>{product.returnPolicy}</p>
              </div>
              <div className="spec-item">
                <label>Stock Left</label>
                <p>{product.stock} items</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
