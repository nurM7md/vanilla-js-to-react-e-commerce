import { Link } from "react-router-dom";
import logo from "../../assets/images/Logo.jpg";
import { useCart } from "../../Context/CartContext";
import { IoMdCart } from "react-icons/io";

const NavBar = () => {
  const { totalItems } = useCart();
  return (
   <div className="fixed top-0 left-0 z-50 flex flex-row items-center justify-between w-full px-4 bg-blue-600 shadow-md sm:px-10 lg:px-56">
  <div>
    <Link to="/">
      <img src={logo} alt="logo" className="w-20 h-14 sm:h-20 sm:w-28" />
    </Link>
  </div>

  <div className="flex items-center space-x-6 font-extrabold text-white sm:space-x-10">
    <Link to="/register" className="hover:underline">Sign Up</Link>
    <Link to="/login" className="hover:underline">Sign In</Link>

    <Link to="/cart" className="relative flex items-center">
      <IoMdCart className="w-7 h-7" />
      <span className="absolute -top-2 -right-3 flex items-center justify-center min-w-[20px] h-5 px-1.5 text-xs font-bold text-blue-600 bg-white rounded-full">
        {totalItems}
      </span>
    </Link>
  </div>
</div>



  );
};

export default NavBar;
