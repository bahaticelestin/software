import { Link } from "react-router-dom";
const NavBar=()=>{
    return(
        <nav>
            <div>
                <ul>
                    <li><Link to="/">Home</Link></li>
                    <li><Link to="/Login">Login</Link></li>
                    <li><Link to="/About">About</Link></li>
                    <li><Link to="/Contact">Contact</Link></li>
                    <li><Link to="/Registration">Registration</Link></li>
                </ul>
            </div>
        </nav>
    )
}
export default NavBar;