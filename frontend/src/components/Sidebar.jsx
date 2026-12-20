import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Package,
  PlusCircle
} from 'lucide-react';

function Sidebar() {
  return (
    <aside className="sidebar">
      <p className="sidebar-heading">MAIN MENU</p>

      <nav className="sidebar-nav">
        <NavLink to="/" end>
          <LayoutDashboard size={20} />
          <span>Dashboard</span>
        </NavLink>

        <NavLink to="/products">
          <Package size={20} />
          <span>Products</span>
        </NavLink>

        <NavLink to="/add-product">
          <PlusCircle size={20} />
          <span>Add Product</span>
        </NavLink>
      </nav>

      <div className="sidebar-footer">
        <p>ProductHub</p>
        <small>Inventory Management</small>
      </div>
    </aside>
  );
}

export default Sidebar;