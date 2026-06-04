import { NavLink, Outlet } from "react-router-dom";
import "./index.css";

function App() {
  return (
    <>
      <nav>
        <NavLink to="/" end> Home</NavLink>
        <NavLink to="/about"> About</NavLink>
        <NavLink to="/contact">Contact</NavLink>
        <NavLink to="/signup">Sign Up</NavLink>
        <NavLink to="/services">Services</NavLink>
        <NavLink to="/profile">Profile</NavLink>
        <NavLink to="/settings">Settings</NavLink>
        <NavLink to="login">Login</NavLink>
      </nav>
      <h1>Welcome to the Home Page!</h1>
      <Outlet />
    </>
  );
}

export default App;