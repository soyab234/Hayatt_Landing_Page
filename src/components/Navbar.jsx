import React, { useState } from "react";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="w-full h-20 bg-white shadow-md fixed top-0 left-0 z-50">
      <div className="flex items-center justify-between h-16 px-6 md:px-20 text-gray-700">

        {/* LOGO */}
        <img src="https://hayattgroup.ae/wp-content/uploads/2025/11/Company-Profile-for-Website-1-1-2.webp" alt="logo" className="w-28" />

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-8">
          <li><a className="font-semibold hover:font-normal" href="#Home">Home</a></li>
          <li><a className="font-semibold hover:font-normal" href="#About">About Us</a></li>
          <li><a className="font-semibold hover:font-normal" href="#Services">Services</a></li>
          <li><a className="font-semibold hover:font-normal" href="#Project">Projects</a></li>
          <li><a className="font-semibold hover:font-normal" href="#Contact">Contact Us</a></li>
        </ul>

        {/* Desktop Button */}
        <button className="hidden md:block bg-blue-500 text-white font-semibold rounded-full px-8 py-2 
         shadow-md hover:bg-white hover:text-blue-600 hover:border hover:border-blue-600 
         transition-all duration-300 ease-in-out">
         Contact Us
        </button>

        {/* Mobile Menu Icon */}
        <button
          className="md:hidden text-3xl"
          onClick={() => setOpen(!open)}
        >
          ☰
        </button>
      </div>

      {/* Mobile Dropdown */}
      {open && (
        <div className="md:hidden bg-white px-6 pb-4 shadow-lg">
          <ul className="flex flex-col gap-4 text-lg">
            <li><a onClick={() => setOpen(false)} href="#Home">Home</a></li>
            <li><a onClick={() => setOpen(false)} href="#About">About Us</a></li>
            <li><a onClick={() => setOpen(false)} href="#Services">Services</a></li>
            <li><a onClick={() => setOpen(false)} href="#Project">Projects</a></li>
            <li><a onClick={() => setOpen(false)} href="#Contact">Contact Us</a></li>
          </ul>

          <button className="mt-4 w-full bg-blue-500 text-white font-semibold rounded-full px-6 py-2 
            shadow-md hover:bg-white hover:text-blue-600 hover:border hover:border-blue-600 
            transition duration-300">
              Contact Us
            </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
