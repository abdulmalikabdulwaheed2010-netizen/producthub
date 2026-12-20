import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus } from 'lucide-react';

import {
  getProducts,
  deleteProduct
} from '../services/productService';

import ProductCard from '../components/ProductCard';
import SearchBar from '../components/SearchBar';

function Products() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadProducts = async () => {
    try {
      setLoading(true);
      setError('');
      const data = await getProducts();
      setProducts(data || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this product?')) {
      return;
    }

    try {
      await deleteProduct(id);
      setProducts(previous =>
        previous.filter(product => product._id !== id)
      );
    } catch (err) {
      alert(err.message);
    }
  };

  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="products-page">
      <div className="page-heading">
        <div>
          <h1>Products</h1>
          <p>Manage all your inventory products.</p>
        </div>

        <Link to="/add-product" className="primary-link">
          <Plus size={19} />
          Add Product
        </Link>
      </div>

      <SearchBar search={search} setSearch={setSearch} />

      {loading && <p>Loading products...</p>}

      {error && <p className="error-message">{error}</p>}

      {!loading && !error && (
        <>
          <p>{filteredProducts.length} products found</p>

          <div className="products-grid">
            {filteredProducts.length === 0 ? (
              <p>No products found.</p>
            ) : (
              filteredProducts.map(product => (
                <ProductCard
                  key={product._id}
                  product={product}
                  onDelete={handleDelete}
                />
              ))
            )}
          </div>
        </>
      )}
    </div>
  );
}

export default Products;