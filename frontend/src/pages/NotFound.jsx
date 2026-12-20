import { Link } from 'react-router-dom';
import { AlertCircle } from 'lucide-react';

function NotFound() {
  return (
    <div className="not-found">
      <AlertCircle size={60} />

      <h1>404</h1>
      <h2>Page Not Found</h2>

      <p>The page you are looking for does not exist.</p>

      <Link to="/" className="primary-link">
        Return to Dashboard
      </Link>
    </div>
  );
}

export default NotFound;