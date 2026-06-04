import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";

function HomePage() {
    return (
        <div className="page">
            <Navbar />

            <h1>Welcome to Recipe Book</h1>
            <p>Browse tasty recipes and submit your own ideas.</p>

            <div className="button-row">
                <Link to="/recipes" className="button-link">
                  View Recipes
                </Link>

                <Link to="/login" className="button-link secondary">
                  Login
                </Link>
            </div>
        </div>
    );
}

export default HomePage;