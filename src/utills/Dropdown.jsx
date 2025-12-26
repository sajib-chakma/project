import React from "react";
import { NavLink } from "react-router-dom";
import { IoIosArrowDown } from "react-icons/io";

const Dropdown = () => {
  const menuItems = [
    { id: 1, title: "Home", path: "/" },
    { id: 2, title: "Shop", path: "/shop" },
    {
      id: 3,
      title: "Pages",
      path: "/pages",
      children: [
        { id: 1, title: "Sub Menu 1", path: "/one" },
        { id: 2, title: "Sub Menu 2", path: "/two" },
      ],
    },
    { id: 4, title: "Blog", path: "/blog" },
    { id: 5, title: "About Us", path: "/about-us" },
    { id: 6, title: "Contact Us", path: "/contact" },
  ];

  const arrowMenus = ["Home", "Shop", "Pages", "Blog", "Contact"];

  return (
    <div>
      <ul className="flex flex-col lg:flex-row gap-5">
        {menuItems.map((menu) => (
          <li key={menu.id} className="relative group">
            <NavLink
              to={menu.path}
              className={({ isActive }) =>
                `flex items-center gap-1 text-[14px] font-[500] font-Poppins transition-colors ${
                  isActive
                    ? "text-green-600"
                    : "text-[var(--color-gray-scale-gray---500)]"
                } hover:text-green-600`
              }
            >
              {menu.title}

              {arrowMenus.includes(menu.title) && (
                <span className="mt-1 transition-transform group-hover:rotate-180">
                  <IoIosArrowDown />
                </span>
              )}
            </NavLink>

            {menu.children && (
              <ul
                className="absolute left-0 top-full pt-4 w-[180px] bg-white shadow-xl rounded-md 
                           opacity-0 invisible group-hover:opacity-100 group-hover:visible 
                           transition-all duration-300 z-50 pointer-events-none group-hover:pointer-events-auto"
              >
                <div className="bg-white border border-gray-100 rounded-md overflow-hidden">
                  {menu.children.map((submenu) => (
                    <li
                      key={submenu.id}
                      className="px-5 py-3 text-[14px] font-[500] text-[var(--color-gray-scale-gray---500)]
                                 hover:text-white hover:bg-green-600 font-Poppins transition-all"
                    >
                      <NavLink className="block w-full" to={submenu.path}>
                        {submenu.title}
                      </NavLink>
                    </li>
                  ))}
                </div>
              </ul>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Dropdown;