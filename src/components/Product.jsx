import './Product.css';

const Product = ({ products }) => {

  if (products.length == 0) {
    return <div className="no-products">Fetching Product....</div>;
  }

  return (
    <div className="product-list">
      {products.map(product => (
        <div key={product.id} className="product-card">
          <img src={product.thumbnail} alt={product.title} className="product-image" />
          <div className="product-info">
            <h3 className="product-title">{product.title}</h3>
            <p className="product-description">{product.description}</p>
            <div className="product-details">
              <span className="product-price">${product.price}</span>
              <span className="product-discount">Save {product.discountPercentage}%</span>
            </div>
            <div className="product-meta">
              <span className="product-rating">⭐ {product.rating}</span>
              <span className="product-stock">In stock: {product.stock}</span>
            </div>
            <div className="product-tags">
              <span className="product-brand">{product.brand}</span>
              <span className="product-category">{product.category}</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Product;