import { Link, useLocation } from "react-router-dom";

function NotFoundPage() {
    const location = useLocation();
    return (
        <div className="page">
            <h1>404 - Page Not Found</h1>
            <p>You tried to visit: {location.pathname}</p>
            <Link to="/">Go back home</Link>
        </div>
    );
}

export default NotFoundPage;