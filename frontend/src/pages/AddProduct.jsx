import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

import ProductForm from '../components/ProductForm';
import { addProduct } from '../services/productService';

function AddProduct() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (product) => {
    try {
      setLoading(true);
      setError('');

      await addProduct(product);

      alert('Product added successfully!');
      navigate('/products');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-page">
      <Link to="/products" className="back-link">
        <ArrowLeft size={18} />
        Back to Products
      </Link>

      <h1>Add New Product</h1>
      <p>Enter your product information below.</p>

      {error && <p className="error-message">{error}</p>}

      <ProductForm
        onSubmit={handleSubmit}
        loading={loading}
      />
    </div>
  );
}

export default AddProduct;