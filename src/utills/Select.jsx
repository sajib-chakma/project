import React from 'react'

const Select = ({ lan }) => {
	return (
		<div>
			<select className='text-[var(--color-gren-gray-scale-700)] font-Poppins text-[12px] bg-transparent outline-none'>
				{
					lan?.map((item, index) => (
						<option key={index} value={item}>
							{item}
						</option>
					))
				}
			</select>
		</div>
	)
}

export default Select;