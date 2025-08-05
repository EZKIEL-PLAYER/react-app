import React from 'react'
import { Link } from 'react-router'

export default function CardProduct({thumbnail, title, description, category, price, id}) {
  return (
    
<Link to={`/products/${id}`} className="max-w-lg mx-auto bg-white rounded-lg shadow-xl overflow-hidden dark:bg-gray-900 m-4">
  <div className="relative">
    <img src={thumbnail} alt="Product Image" className="w-full h-auto object-cover"/>
      <div className="absolute top-2 left-2">
           <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-sm font-medium bg-red-100 text-red-800 dark:bg-red-800 dark:text-red-100">
        {category}
      </span>
        </div>
   </div>
  <div className="p-6">
    <h2 className="text-2xl font-semibold text-gray-800 mb-2 dark:text-white">
      {title}
    </h2>
    <p className="text-gray-700 dark:text-gray-300 text-sm mb-4">
        {description}
    </p>
        <div className="flex items-center mb-4 space-x-1">
                    <svg className="w-4 h-4 fill-current text-yellow-500" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                       <path d="M12 17.27L18.18 21L16.54 13.97L22 9.24L14.81 8.63L12 2L9.19 8.63L2 9.24L7.46 13.97L5.82 21L12 17.27Z"></path>
                    </svg>
                    <svg className="w-4 h-4 fill-current text-yellow-500" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path d="M12 17.27L18.18 21L16.54 13.97L22 9.24L14.81 8.63L12 2L9.19 8.63L2 9.24L7.46 13.97L5.82 21L12 17.27Z"></path>
                   </svg>
                  <svg className="w-4 h-4 fill-current text-yellow-500" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 17.27L18.18 21L16.54 13.97L22 9.24L14.81 8.63L12 2L9.19 8.63L2 9.24L7.46 13.97L5.82 21L12 17.27Z"></path>
                  </svg>
                 <svg className="w-4 h-4 fill-current text-gray-400" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                 <path d="M12 17.27L18.18 21L16.54 13.97L22 9.24L14.81 8.63L12 2L9.19 8.63L2 9.24L7.46 13.97L5.82 21L12 17.27Z"></path>
                </svg>
                <svg className="w-4 h-4 fill-current text-gray-400" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 17.27L18.18 21L16.54 13.97L22 9.24L14.81 8.63L12 2L9.19 8.63L2 9.24L7.46 13.97L5.82 21L12 17.27Z"></path>
                </svg>
            <span className="ml-1 text-gray-600 dark:text-gray-400 text-sm">(34 Reviews)</span>
        </div>

        <div className="flex items-center justify-between">
         <div className="flex items-center space-x-2">
                <img className="w-8 h-8 rounded-full object-cover" src="https://i.pravatar.cc/100" alt="avatar" aria-label="Seller's Profile Image"/>
               <span className="text-sm text-gray-500 dark:text-gray-400">Seller: Tech Emporium</span>
            </div>
             
          <span className="text-xl font-bold text-gray-900 dark:text-gray-200">${price}</span>
           
         </div>
       <div className="flex justify-end mt-6">
           <button className="px-4 py-2 bg-blue-600 text-white font-semibold rounded hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 transition-colors duration-200" >
               Add to cart
           </button>
       </div>
  </div>
</Link>

  )
}
