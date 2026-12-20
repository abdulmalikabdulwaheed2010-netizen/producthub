import { useEffect, useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

import ProductForm from '../components/ProductForm';

import {
  getProductById,
  updateProduct
} from '../services/productService';

function EditProduct() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadProduct = async () => {
      try {
        const data = await getProductById(id);
        setProduct(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    loadProduct();
  }, [id]);

  const handleUpdate = async (updatedProduct) => {
    try {
      setSaving(true);
      setError('');

      await updateProduct(id, updatedProduct);

      alert('Product updated successfully!');
      navigate('/products');
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <p>Loading product...</p>;

  return (
    <div className="form-page">
      <Link to="/products" className="back-link">
        <ArrowLeft size={18} />
        Back to Products
      </Link>

      <h1>Edit Product</h1>

      {error && <p className="error-message">{error}</p>}

      {product && (
        <ProductForm
          initialData={product}
          onSubmit={handleUpdate}
          loading={saving}
        />
      )}
    </div>
  );
}

export default EditProduct;