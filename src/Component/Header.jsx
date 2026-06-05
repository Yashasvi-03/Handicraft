import React, { useState, useEffect, useContext } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { IoCartOutline, IoMenu, IoClose, IoPersonCircleOutline } from "react-icons/io5";
import { toast } from 'react-toastify';

// import { SignedIn, SignedOut, SignInButton, UserButton } from "@clerk/clerk-react"; // Removed Clerk

import { StoreContext } from "../Context/StoreContext";

const Header = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { cartItem, token, setToken, clearCart } = useContext(StoreContext);


  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const totalItems = Object.values(cartItem).filter((item) => item > 0).length;



  const handleLogout = () => {
    clearCart(); // Clear cart in state (shows 0)
    localStorage.removeItem('currentUser');
    localStorage.removeItem('token');
    setToken(""); // Update context state
    navigate('/');
  };

  const handleAuthRedirect = (e, path) => {
    if (!token) {
        e.preventDefault();
        navigate('/login');
    }
  };


  return (
    <div className="bg-white shadow-2xl py-3 fixed top-0 left-0 w-full z-50">
      <div className="flex  max-w-6xl mx-auto px-4 justify-between items-center">
        <div className="flex gap-7 items-center">
          <NavLink to="/" className="cursor-pointer">
            <h1 className="text-3xl font-bold">
              <span className="text-orange-800">H</span>andicraft
            </h1>
          </NavLink>
        </div>
        <div className="flex gap-10 items-center">
            {/* Desktop Menu */}
          <ul className="hidden md:flex gap-10 font-semibold text-xl">
            <NavLink
              to={"/"}
              className={({ isActive }) =>
                `${
                  isActive
                    ? "border-b-3 transition-all  border-orange-800"
                    : "text-black"
                } cursor-pointer`
              }
            >
              {" "}
              <li>Home</li>
            </NavLink>
            <NavLink
              to={"/product"}
              onClick={(e) => handleAuthRedirect(e, "/product")}
              className={({ isActive }) =>
                `${
                  isActive
                    ? "border-b-3 transition-all  border-orange-800"
                    : "text-black"
                } cursor-pointer`
              }
            >
              {" "}
              <li>Product</li>
            </NavLink>
            <NavLink
              to={"/about"}
              className={({ isActive }) =>
                `${
                  isActive
                    ? "border-b-3 transition-all  border-orange-800"
                    : "text-black"
                } cursor-pointer`
              }
            >
              <li>About</li>
            </NavLink>
            <NavLink
              to={"/contect"}
              className={({ isActive }) =>
                `${
                  isActive
                    ? "border-b-3 transition-all  border-orange-800"
                    : "text-black"
                } cursor-pointer`
              }
            >
              <li>Contact</li>
            </NavLink>
          </ul>

            <div className="flex items-center gap-10">
              <NavLink to="/cart" className="relative cursor-pointer" id="cart-icon" onClick={(e) => handleAuthRedirect(e, "/cart")}>
                <IoCartOutline className="h-7 w-7" />
                {totalItems > 0 && (
                  <span className="bg-orange-800 text-white px-2 rounded-full -top-3  -right-3 absolute">
                    {totalItems}
                  </span>
                )}
              </NavLink>

                 <div className='hidden md:block'>
                   {token ? ( // Use token from context
                     <div className="flex items-center gap-10">
                        <NavLink to="/profile" className="text-orange-800 hover:text-orange-600 transition-colors" title="My Profile">
                           <IoPersonCircleOutline className="h-8 w-8" />
                        </NavLink>
                       <button

                       onClick={handleLogout}
                       className="bg-orange-800 text-white px-3 py-1 rounded-md cursor-pointer font-semibold hover:bg-orange-900"
                     >
                       Logout
                     </button>
                     </div>
                   ) : (
                     <NavLink to="/login">
                       <button className="bg-orange-800 text-white px-3 py-1 rounded-md cursor-pointer font-semibold">
                         Login
                       </button>
                     </NavLink>
                   )}
                </div>

              
              {/* Hamburger Icon */}
              <div className="md:hidden">
                <button onClick={toggleMenu} className="text-3xl focus:outline-none">
                  {isMenuOpen ? <IoClose /> : <IoMenu />}
                </button>
              </div>
            </div>
        </div>
      </div>
      
      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <div className="md:hidden bg-white shadow-lg absolute top-full left-0 w-full z-50 flex flex-col items-center py-4 gap-4">
             <NavLink
              to={"/"}
              onClick={toggleMenu}
              className={({ isActive }) =>
                `${
                  isActive
                    ? "text-orange-800 font-bold"
                    : "text-black"
                } text-xl cursor-pointer`
              }
            >
              Home
            </NavLink>
            <NavLink
              to={"/product"}
              onClick={(e) => {
                  toggleMenu();
                  handleAuthRedirect(e, "/product");
              }}
              className={({ isActive }) =>
                `${
                  isActive
                    ? "text-orange-800 font-bold"
                    : "text-black"
                } text-xl cursor-pointer`
              }
            >
              Product
            </NavLink>
            <NavLink
              to={"/about"}
              onClick={toggleMenu}
              className={({ isActive }) =>
                `${
                  isActive
                    ? "text-orange-800 font-bold"
                    : "text-black"
                } text-xl cursor-pointer`
              }
            >
              About
            </NavLink>
            <NavLink
              to={"/contect"}
              onClick={toggleMenu}
              className={({ isActive }) =>
                `${
                  isActive
                    ? "text-orange-800 font-bold"
                    : "text-black"
                } text-xl cursor-pointer`
              }
            >
              Contact
            </NavLink>
             <div className='md:hidden flex flex-col items-center gap-4'>
                 {token && (
                    <NavLink
                        to="/profile"
                        onClick={toggleMenu}
                        className={({ isActive }) =>
                            `${isActive ? "text-orange-800 font-bold" : "text-black"} text-xl cursor-pointer flex items-center gap-2`
                        }
                    >
                        <IoPersonCircleOutline className="h-6 w-6" /> My Profile
                    </NavLink>
                 )}
                 {token ? ( // Use token from context
                     <button

                       onClick={handleLogout}
                       className="bg-orange-800 text-white px-3 py-1 rounded-md cursor-pointer font-semibold text-lg hover:bg-orange-900"
                     >
                       Logout
                     </button>
                   ) : (
                     <NavLink to="/login" onClick={toggleMenu}>
                       <button className="bg-orange-800 text-white px-3 py-1 rounded-md cursor-pointer font-semibold text-lg">
                         Login
                       </button>
                     </NavLink>
                   )}
            </div>

        </div>
      )}


    </div>
  );
};

export default Header;
