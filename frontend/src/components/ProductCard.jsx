import { Package, Trash2, Edit, CalendarDays } from 'lucide-react';
import { Link } from 'react-router-dom';

function formatDate(date) {
  if (!date) return 'Not recorded';

  return new Date(date).toLocaleDateString('en-NG', {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  });
}

function ProductCard({ product, onDelete }) {
  return (
    <div className="product-card">
      <div className="product-image">
        {product.imageUrl ? (
          <img src={product.imageUrl} alt={product.name} />
        ) : (
          <Package size={45} />
        )}
      </div>

      <div className="product-info">
        <span className="product-category">
          {product.category}
        </span>

        <h3>{product.name}</h3>
        <p>{product.description}</p>

        <h2>₦{Number(product.price).toLocaleString()}</h2>

        <p>Stock: {product.stock}</p>

        <div className="product-dates">
          <p>
            <CalendarDays size={16} />
            Stock Entry: {formatDate(product.stockEntryDate)}
          </p>

          <p>
            <CalendarDays size={16} />
            Last Restocked: {formatDate(product.lastRestockedDate)}
          </p>
        </div>

        <div className="product-actions">
          <Link to={`/edit-product/${product._id}`}>
            <Edit size={17} />
            Edit
          </Link>

          <button onClick={() => onDelete(product._id)}>
            <Trash2 size={17} />
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;