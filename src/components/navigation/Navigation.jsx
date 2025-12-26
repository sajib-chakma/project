import React, { useEffect, useState } from "react";
import Header from "./Header";
import Dropdown from "../../utills/Dropdown";
import { FiPhoneCall, FiSearch, FiHeart } from "react-icons/fi";
import { SlHandbag } from "react-icons/sl";
import { FaRegUser } from "react-icons/fa";
import { RiMenu3Fill } from "react-icons/ri";
import { IoClose } from "react-icons/io5";
import { Link } from "react-router-dom";
import { searchProducts } from "../../api/products";


const Navigation = () => {
  let [toggle, setToggle] = useState(false);
  let [searchOpen, setSearchOpen] = useState(false);
  let [query, setQuery] = useState("");
  let [products, setProducts] = useState(null);

  let toggleHandler = () => {
    setToggle(!toggle);
  };

  // 🔍 API based search (design unchanged)
  useEffect(() => {
    if (query === "") {
      setProducts(null);
      return;
    }

    let timer = setTimeout(async () => {
      const data = await searchProducts(query);
      setProducts(data);
    }, 400);

    return () => clearTimeout(timer);
  }, [query]);

  return (
    <div className="relative z-[999] shadow lg:shadow-none bg-white font-Poppins">
      <Header />

      <div className="container mx-auto px-5 lg:px-15 py-[15px]">
        <div className="grid grid-cols-5 items-center">
          <div className="col-span-2 hidden lg:flex items-center">
            <Dropdown />
          </div>

          <div className="col-span-1 flex justify-start lg:justify-center">
            <Link to="/">
              <img className="max-w-[130px]" src="images/Logo.png" alt="logo" />
            </Link>
          </div>

          <div className="col-span-4 lg:col-span-2 flex gap-4 lg:gap-6 justify-end items-center">
            <div className="hidden md:flex items-center gap-2">
              <span className="text-xl"><FiPhoneCall /></span>
              <span className="font-[500] text-[14px]">(219) 555-0114</span>
            </div>

            <ul className="flex items-center gap-3 lg:gap-5">
              <li onClick={() => setSearchOpen(true)} className="text-xl cursor-pointer hover:text-green-600 transition">
                <FiSearch />
              </li>
              <li className="text-xl hidden sm:block"><FiHeart /></li>
              <li className="text-xl relative">
                <SlHandbag />
                <span className="absolute text-[10px] -top-1 -right-[5px] bg-green-600 border border-white w-[15px] h-[15px] flex items-center justify-center rounded-full text-white">2</span>
              </li>
              <li className="text-xl hidden sm:block"><FaRegUser /></li>
              <li onClick={toggleHandler} className="lg:hidden text-2xl cursor-pointer ml-2">
                <RiMenu3Fill />
              </li>
            </ul>
          </div>
        </div>
      </div>

      {(toggle || searchOpen) && (
        <div onClick={() => { setToggle(false); setSearchOpen(false); }} className="bg-black/60 inset-0 fixed z-40"></div>
      )}

      <div className={`fixed lg:hidden px-5 transform ${toggle ? "translate-x-0" : "-translate-x-full"} transition duration-300 py-6 top-0 left-0 h-screen bg-[#DAE5DA] max-w-[300px] w-[80%] z-50`}>
        <div className="flex items-center justify-between mb-8 border-b pb-4">
          <Link to="/" onClick={() => setToggle(false)}>
            <img className="max-w-[110px]" src="images/Logo.png" alt="logo" />
          </Link>
          <span onClick={toggleHandler} className="w-[35px] h-[35px] bg-white rounded-full flex items-center justify-center cursor-pointer text-xl">
            <IoClose />
          </span>
        </div>
        <Dropdown />
      </div>

      {searchOpen && (
        <div className="fixed inset-0 bg-white z-[1000] overflow-y-auto">
          <div className="flex items-center px-6 py-4 border-b sticky top-0 bg-white">
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search vegetables, fruits..."
              className="flex-1 focus:outline-none p-4 text-lg"
              autoFocus
            />
            <IoClose onClick={() => { setSearchOpen(false); setQuery(""); }} className="text-3xl cursor-pointer" />
          </div>

          <div className="px-6 py-10">
            {products && products.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {products.map(item => (
                  <div key={item.id} className="border p-4 rounded-lg shadow-sm">
                    <img src={item.image} alt={item.title} className="h-40 w-full object-cover rounded mb-3" />
                    <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded uppercase">{item.category}</span>
                    <h2 className="font-bold mt-2">{item.title}</h2>
                    <p className="text-xs text-gray-600">{item.description}</p>
                    <p className="text-lg font-bold text-green-600 mt-2">${item.price}</p>
                  </div>
                ))}
              </div>
            ) : query && (
              <div className="text-center mt-20">
                <img src="images/404.png" className="mx-auto w-[300px]" />
                <h3 className="text-xl mt-4">No products found</h3>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Navigation;