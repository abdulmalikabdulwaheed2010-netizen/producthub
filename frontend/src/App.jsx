import { Routes, Route, Navigate } from 'react-router-dom';

import Header from './components/Header';
import Sidebar from './components/Sidebar';

import Dashboard from './pages/Dashboard';
import Products from './pages/Products';
import AddProduct from './pages/AddProduct';
import EditProduct from './pages/EditProduct';
import NotFound from './pages/NotFound';

import Login from './pages/Login';
import Register from './pages/Register';

function ProtectedLayout({ children }) {
  const token = localStorage.getItem('producthub_token');

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="app">
      <Header />

      <div className="app-layout">
        <Sidebar />

        <main className="main-content">
          {children}
        </main>
      </div>
    </div>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      <Route
        path="/"
        element={
          <ProtectedLayout>
            <Dashboard />
          </ProtectedLayout>
        }
      />

      <Route
        path="/products"
        element={
          <ProtectedLayout>
            <Products />
          </ProtectedLayout>
        }
      />

      <Route
        path="/add-product"
        element={
          <ProtectedLayout>
            <AddProduct />
          </ProtectedLayout>
        }
      />

      <Route
        path="/edit-product/:id"
        element={
          <ProtectedLayout>
            <EditProduct />
          </ProtectedLayout>
        }
      />

      <Route
        path="*"
        element={<NotFound />}
      />
    </Routes>
  );
}

export default App;