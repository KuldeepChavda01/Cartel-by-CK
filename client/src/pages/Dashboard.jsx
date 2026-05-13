import "../styles/dashboard.css";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axiosInstance from "../api/axios";
import Navbar from "../components/Navbar";
import Pagination from "../components/Pagination";
import Loading from "../components/Loading";

const Dashboard = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalProducts, setTotalProducts] = useState(0);
  const limit = 8;
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const skip = (currentPage - 1) * limit;
        const response = await axiosInstance.get(
          `/products?limit=${limit}&skip=${skip}`,
        );
        setProducts(response.data.products);
        setTotalProducts(response.data.total);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, [currentPage]);

  return (
    <div>
      <Navbar />
      <div className="container section">
        <h1 className="dashboard-title">Discover Products</h1>
        <div className="products-grid">
          {loading ? (
            <Loading type="card" count={8} />
          ) : (
            products.map((product) => (
              <div
                className="product-card"
                key={product.id}
                onClick={() => navigate(`/products/${product.id}`)}
              >
                <img src={product.thumbnail} alt={product.title} />
                <div className="product-content">
                  <h3>{product.title}</h3>
                  <p className="product-desc">{product.description}</p>
                  <div className="product-bottom">
                    <span>₹ {product.price}</span>
                    <button>View Details</button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
        {!loading && (
          <Pagination
            total={totalProducts}
            limit={limit}
            currentPage={currentPage}
            setCurrentPage={setCurrentPage}
          />
        )}
      </div>
    </div>
  );
};

export default Dashboard;
