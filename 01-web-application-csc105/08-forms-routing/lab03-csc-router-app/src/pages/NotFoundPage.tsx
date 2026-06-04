import { Link, useLocation } from "react-router-dom";

function NotFoundPage() {
  const location = useLocation();

  return (
    <div>
      <h2>404 — Page Not Found</h2>
      <p>
        <code>{location.pathname}</code> does not exist.
      </p>
      <Link to="/">← Go back to Home</Link>
    </div>
  );
}

export default NotFoundPage;