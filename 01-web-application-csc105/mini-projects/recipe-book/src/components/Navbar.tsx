import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <NavLink
        to="/"
        className={({ isActive }) => (isActive ? "nav-link active-link" : "nav-link")}
      >
        Home
      </NavLink>

      <NavLink
        to="/recipes"
        className={({ isActive }) => (isActive ? "nav-link active-link" : "nav-link")}
      >
        Recipes
      </NavLink>

      <NavLink
        to="/submit"
        className={({ isActive }) => (isActive ? "nav-link active-link" : "nav-link")}
      >
        Submit Recipe
      </NavLink>
    </nav>
  );
}

export default Navbar;
