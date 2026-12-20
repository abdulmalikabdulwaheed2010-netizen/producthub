import { useEffect, useState } from 'react';
import {
  Package,
  Boxes,
  Wallet,
  TrendingUp
} from 'lucide-react';

import { getProducts } from '../services/productService';

function Dashboard() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const data = await getProducts();
        setProducts(data || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, []);

  const totalStock = products.reduce(
    (sum, product) => sum + Number(product.stock || 0), 0
  );

  const inventoryValue = products.reduce(
    (sum, product) =>
      sum + Number(product.price || 0) * Number(product.stock || 0), 0
  );

  const stats = [
    {
      title: 'Total Products',
      value: products.length,
      icon: Package
    },
    {
      title: 'Total Stock',
      value: totalStock,
      icon: Boxes
    },
    {
      title: 'Inventory Value',
      value: `₦${inventoryValue.toLocaleString()}`,
      icon: Wallet
    }
  ];

  return (
    <div className="dashboard">
      <div className="page-heading">
        <div>
          <h1>Dashboard</h1>
          <p>Welcome back! Here's your inventory overview.</p>
        </div>
        <TrendingUp size={30} />
      </div>

      {loading && <p>Loading dashboard...</p>}

      {error && <p className="error-message">{error}</p>}

      {!loading && !error && (
        <div className="stats-grid">
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div className="stat-card" key={stat.title}>
                <div className="stat-icon">
                  <Icon size={25} />
                </div>

                <p>{stat.title}</p>
                <h2>{stat.value}</h2>
              </div>
            );
          })}
        </div>
      )}

      <section className="welcome-card">
        <h2>Welcome to ProductHub</h2>
        <p>
          Manage your products, monitor stock and keep track
          of your inventory from one place.
        </p>
      </section>
    </div>
  );
}

export default Dashboard;