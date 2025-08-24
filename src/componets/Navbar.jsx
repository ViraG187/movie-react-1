import { Link } from "react-router-dom";
import "../css/Navbar.css"

function Navbar(){
    return (
    <nav>
    <div className="navbar-brand">
        <Link to="/" className="nav-links" >Movie-App</Link>
    </div>
        
    <div className="navbar">
        <Link to="/" className="nav-links">Home</Link>
        <Link to="/fav" className="nav-links">Favorites</Link>

    </div>
    </nav>
    )
}

export default Navbar;