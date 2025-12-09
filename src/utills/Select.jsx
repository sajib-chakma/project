import React from 'react'

const Select = ({lan,}) => {

  return (
    <div>
        <select name="" id="" className='text-gray-scale-gray---500 text-[12px] font-poppins'>
            {
                lan?.map((language, index) => {
                    return(
                        <option key={index} value="">{language}</option>
                    )
                })
            }
        </select>
    </div>
  )
}

export default Select