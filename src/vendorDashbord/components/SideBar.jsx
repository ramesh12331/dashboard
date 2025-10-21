// import React from 'react'

// const SideBar = () => {
//   return (
//     <div className='sideBarSection bg-gray-100 px-4 py-4 max-w-[15%] h-[90vh] '>
//         <ul className='space-y-2 font-semibold cursor-pointer'>
//             <li>Add Firm</li>
//             <li>Add Product</li>
//             <li>All Products</li>
//             <li>User Details</li>
//         </ul>
//     </div>
//   )
// }

// export default SideBar

// *****************

import React from "react";

const SideBar = ({showFirmHandler,showProductHandler}) => {
  return (
    <div className="bg-gray-100 px-6 py-6 
                    w-full md:max-w-[18%] 
                    md:h-screen">
      <ul className="space-y-4 font-medium cursor-pointer">
        <li className="hover:text-blue-600 transition" onClick={showFirmHandler}>Add Firm</li>
        <li className="hover:text-blue-600 transition" onClick={showProductHandler}>Add Product</li>
        <li className="hover:text-blue-600 transition">All Products</li>
        <li className="hover:text-blue-600 transition">User Details</li>
      </ul>
    </div>
  );
};

export default SideBar;
