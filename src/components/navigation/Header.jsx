import React from 'react'
import { FiMapPin } from "react-icons/fi";
import Select from '../../utills/Select';


const Header = () => {

    let languages = ["Bng", "Eng","Hindi"];
    let currency = ["BDT","USD","INR"]
    return (
        <div className='hidden lg:visible lg:flex justify-between items-center bg-gren-gray-scale-50'>
            <div className='flex  items-center gap-3 px-5 py-3 text-gray-scale-gray---500 '>
                <span><FiMapPin /></span> <p className='font-poppins text-[12px] text-gray-scale-gray---500 '>Store Location: Lincoln- 344, Illinois, Chicago, USA</p>
            </div>

            <div className='flex gap-5 px-5 py-3'>
                <Select lan={languages} />
                <Select lan={currency} />
            </div>

        </div>
    )
}

export default Header