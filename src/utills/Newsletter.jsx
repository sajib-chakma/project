import React from "react";
import { FaFacebookF, FaTwitter, FaPinterestP, FaInstagram } from "react-icons/fa";

const Newsletter = () => {
  return (
    <div className="bg-gray-50 py-9 w-full">
      <div className="max-w-[1920px] mx-auto px-4 sm:px-8 md:px-16 lg:px-24 xl:px-[100px] flex flex-col lg:flex-row items-center justify-between gap-8">
        <div className="max-w-md">
          <h3 className="text-2xl font-bold text-gray-900 mb-2">
            Subscribe our Newsletter
          </h3>
          <p className="text-gray-500 text-sm">
            Pellentesque eu nibh eget mauris congue mattis mattis nec
            tellus. Phasellus imperdiet elit eu magna.
          </p>
        </div>
        
        <div className="flex-1 max-w-xl w-full">
          <div className="flex bg-white border border-gray-200 rounded-full overflow-hidden p-1 shadow-sm">
            <input
              type="email"
              placeholder="Your email address"
              className="flex-1 px-6 py-2 outline-none text-sm"
            />
            <button className="bg-green-600 text-white px-8 py-2.5 rounded-full font-bold hover:bg-green-700 transition-all">
              Subscribe
            </button>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          {[FaFacebookF, FaTwitter, FaPinterestP, FaInstagram].map((Icon, i) => (
            <button
              key={i}
              className="w-10 h-10 flex items-center justify-center rounded-full transition-all text-gray-600 hover:bg-green-600 hover:text-white"
            >
              <Icon size={18} />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Newsletter;