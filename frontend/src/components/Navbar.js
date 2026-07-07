import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">🛒 MyStore</div>

      <ul className="nav-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/orders">Orders</Link></li>
        <li><Link to="/payment">Payment</Link></li>
      </ul>

      <div className="cart">
        🛒 Cart
      </div>
    </nav>
  );
}

export default Navbar;