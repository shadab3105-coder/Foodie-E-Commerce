import React from "react";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white mt-5">
      
      <div className="max-w-6xl mx-auto px-5 py-8 grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Brand */}
        <div>
          <h2 className="text-xl font-bold text-green-400">Foodie</h2>
          <p className="text-sm mt-2 text-gray-300">
            Delicious food delivered to your doorstep. Fast, fresh and affordable.
          </p>
        </div>

        {/* Links */}
        <div>
          <h3 className="font-semibold mb-2">Quick Links</h3>
          <ul className="text-sm text-gray-300 space-y-1">
            <li className="hover:text-white cursor-pointer">Home</li>
            <li className="hover:text-white cursor-pointer">Menu</li>
            <li className="hover:text-white cursor-pointer">Cart</li>
            <li className="hover:text-white cursor-pointer">Contact</li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="font-semibold mb-2">Contact</h3>
          <p className="text-sm text-gray-300">Email: support@foodie.com</p>
          <p className="text-sm text-gray-300">Phone: +91 8240094106</p>
          <p className="text-sm text-gray-300">Location: Kolkata, West Bengal, India</p>
        </div>

      </div>

      {/* Bottom */}
      <div className="text-center text-sm text-gray-400 border-t  py-3">
        © 2026 Foodie. All rights reserved.
      </div>

    </footer>
  );
};

export default Footer;