import { Link } from "react-router";
import logoImg from "/images/logo.png";
const Navbar = () => {
  return (
    <nav className="navbar">
      {/* logo navbar */}
      <Link to="/" className="flex-none w-10">
        <img src={logoImg} alt="logo image webiste" />
      </Link>
      {/* search */}
      
    </nav>
  );
};

export default Navbar;
