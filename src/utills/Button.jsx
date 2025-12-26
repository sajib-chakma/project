import React from "react";
import { IoIosArrowRoundForward } from "react-icons/io";

const Button = ({title}) => {
  return (
    <div>
      <button className="bg-branding-success py-[12px] px-[35px] text-white rounded-full flex leading-0 justify-center gap-2 items-center cursor-pointer hover:bg-transparent hover:outline hover:outline-branding-success hover:text-branding-success">
        {title}
        <span className="text-[30px]">
          <IoIosArrowRoundForward />
        </span>
      </button>
    </div>
  );
};

export default Button;
