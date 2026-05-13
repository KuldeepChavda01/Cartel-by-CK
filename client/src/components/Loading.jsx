import "../styles/components.css";

const Loading = ({ type = "card", count = 1 }) => {
  if (type === "spinner") {
    return (
      <div className="spinner-wrapper">
        <div className="loading-spinner"></div>
      </div>
    );
  }

  const renderSkeleton = () => {
    return (
      <div className="skeleton-card">
        <div className="skeleton-image shim"></div>
        <div className="skeleton-content">
          <div className="skeleton-line title shim"></div>
          <div className="skeleton-line desc shim"></div>
          <div className="skeleton-footer">
            <div className="skeleton-price shim"></div>
            <div className="skeleton-btn shim"></div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="products-grid">
      {[...Array(count)].map((_, i) => (
        <div key={i}>{renderSkeleton()}</div>
      ))}
    </div>
  );
};

export default Loading;
