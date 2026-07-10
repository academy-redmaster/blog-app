import { Link } from "react-router";
import logoImg from "/images/logo.png";
import { useState, useEffect, useRef } from "react";
import { FiSearch, FiX } from "react-icons/fi";
import { TiPen } from "react-icons/ti";
import { HiOutlineUserCircle } from "react-icons/hi";
import { IoMdNotificationsOutline } from "react-icons/io";
import { motion, AnimatePresence } from "framer-motion";

const Navbar = () => {
  const [searchShow, setSearchShow] = useState(false);
  const [searchValue, setSearchValue] = useState("");
  const navbarRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      // بستن سرچ وقتی خارج از کل نوار کلیک میشه
      if (navbarRef.current && !navbarRef.current.contains(event.target)) {
        setSearchShow(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Animation variants
  const navVariants = {
    hidden: { y: -20, opacity: 0 },
    visible: { 
      y: 0, 
      opacity: 1,
      transition: { 
        duration: 0.4,
        ease: "easeOut"
      }
    }
  };

  const searchVariants = {
    hidden: { 
      opacity: 0,
      scale: 0.95,
      y: -10
    },
    visible: { 
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        duration: 0.2,
        ease: "easeOut"
      }
    },
    exit: {
      opacity: 0,
      scale: 0.95,
      y: -10,
      transition: {
        duration: 0.15,
        ease: "easeIn"
      }
    }
  };

  const buttonVariants = {
    hover: {
      scale: 1.05,
      transition: {
        type: "spring",
        stiffness: 400,
        damping: 10
      }
    },
    tap: {
      scale: 0.95
    }
  };

  const iconVariants = {
    hover: {
      rotate: -10,
      scale: 1.1,
      transition: {
        type: "spring",
        stiffness: 300
      }
    }
  };

  const notificationDotVariants = {
    pulse: {
      scale: [1, 1.2, 1],
      transition: {
        duration: 2,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  };

  // تابع toggle با قابلیت بستن
  const toggleSearch = () => {
    setSearchShow(prev => !prev);
  };

  return (
    <motion.nav 
      ref={navbarRef}
      variants={navVariants}
      initial="hidden"
      animate="visible"
      className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-md border-b border-grey/60 shadow-sm"
    >
      <div className="flex items-center justify-between max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 md:h-[72px]">
        {/* Logo */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          transition={{ type: "spring", stiffness: 400, damping: 10 }}
        >
          <Link to="/" className="flex-shrink-0 block">
            <img src={logoImg} alt="logo" className="h-8 md:h-9 w-auto" />
          </Link>
        </motion.div>

        {/* Search - Desktop */}
        <div className="hidden md:flex items-center flex-1 max-w-lg mx-6 relative">
          <motion.div 
            className="relative w-full"
            whileFocusWithin={{ scale: 1.01 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
          >
            <FiSearch 
              className="absolute left-4 top-1/2 -translate-y-1/2 text-dark-grey/60 transition-colors duration-200" 
              size={18} 
            />
            <input
              type="text"
              placeholder="Search stories..."
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              className="w-full bg-grey/80 hover:bg-grey focus:bg-white text-black placeholder:text-dark-grey/60 pl-11 pr-4 py-2.5 rounded-full border-2 border-transparent focus:border-purple/40 focus:ring-2 focus:ring-purple/10 transition-all duration-200 text-base"
            />
            {searchValue && (
              <motion.button
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0 }}
                onClick={() => setSearchValue("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-dark-grey/60 hover:text-black transition-colors"
              >
                <FiX size={16} />
              </motion.button>
            )}
          </motion.div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-1 md:gap-3">
          {/* Mobile Search Toggle */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="md:hidden p-2.5 rounded-full hover:bg-grey transition-colors duration-200 relative"
            onClick={toggleSearch}
          >
            <FiSearch className="w-5 h-5 text-dark-grey" />
            {/* اندیکاتور باز بودن سرچ */}
            {searchShow && (
              <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-purple rounded-full" />
            )}
          </motion.button>

          {/* Write Button */}
          <motion.div
            variants={buttonVariants}
            whileHover="hover"
            whileTap="tap"
          >
            <Link
              to="/editor"
              className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-full text-black hover:bg-grey/80 transition-all duration-200 group"
            >
              <motion.div variants={iconVariants}>
                <TiPen className="w-5 h-5 text-dark-grey" />
              </motion.div>
              <span className="text-base font-medium">Write</span>
            </Link>
          </motion.div>

          {/* Notification */}
          <motion.button 
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="hidden md:flex p-2.5 rounded-full hover:bg-grey/80 transition-colors duration-200 relative"
          >
            <IoMdNotificationsOutline className="w-5 h-5 text-dark-grey" />
            <motion.span 
              variants={notificationDotVariants}
              animate="pulse"
              className="absolute top-1.5 right-1.5 w-2 h-2 bg-red rounded-full border-2 border-white"
            />
          </motion.button>

          {/* Sign In */}
          <motion.div
            variants={buttonVariants}
            whileHover="hover"
            whileTap="tap"
          >
            <Link
              to="/signIn"
              className="px-5 py-2 text-base font-medium text-white bg-black rounded-full hover:bg-black/85 transition-all duration-200 shadow-sm hover:shadow-md"
            >
              Sign In
            </Link>
          </motion.div>

          {/* Sign Up */}
          <motion.div
            variants={buttonVariants}
            whileHover="hover"
            whileTap="tap"
          >
            <Link
              to="/signUp"
              className="hidden md:flex items-center gap-2 px-5 py-2 text-base font-medium text-black border-2 border-grey/80 rounded-full hover:bg-grey/80 hover:border-grey transition-all duration-200"
            >
              <HiOutlineUserCircle className="w-5 h-5" />
              Sign Up
            </Link>
          </motion.div>
        </div>
      </div>

      {/* Mobile Search Overlay */}
      <AnimatePresence>
        {searchShow && (
          <motion.div 
            variants={searchVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="md:hidden absolute top-full left-0 right-0 bg-white/98 backdrop-blur-sm border-b border-grey/60 px-4 py-3 shadow-lg"
          >
            <div className="relative">
              <FiSearch 
                className="absolute left-4 top-1/2 -translate-y-1/2 text-dark-grey/60" 
                size={18} 
              />
              <input
                type="text"
                placeholder="Search..."
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                className="w-full bg-grey/80 text-black placeholder:text-dark-grey/60 pl-11 pr-4 py-3 rounded-full border-2 border-transparent focus:border-purple/40 focus:bg-white focus:ring-2 focus:ring-purple/10 transition-all duration-200 text-base"
                autoFocus
              />
              {searchValue && (
                <motion.button
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  onClick={() => setSearchValue("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-dark-grey/60 hover:text-black"
                >
                  <FiX size={18} />
                </motion.button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;