// import React from 'react'

// const NavBar = () => {
//   return (
//     <div className='navSection flex justify-between bg-blue-600 py-4 items-center px-[20px] text-lg text-white'>
//       <div className='company'>
//         Vendor Dashbord
//       </div>
//       <div className='userAuth'>
//         <span>Login / </span>
//         <span>Register</span>
//       </div>
//     </div>
//   )
// }

// export default NavBar

// ****************

import React from "react";

const NavBar = ({showLoginHandler,showRegisterHandler}) => {
  console.log(showLoginHandler)
  return (
    <div className="navSection flex justify-between items-center 
                    bg-blue-600 py-4 px-4 md:px-8 text-lg text-white shadow">
      <div className="font-semibold text-xl">
        Vendor Dashboard
      </div>
      <div className="flex space-x-2 text-base md:text-lg cursor-pointer">
        <span className="hover:underline" onClick={showLoginHandler}>Login</span>
        <span>/</span>
        <span className="hover:underline" onClick={showRegisterHandler}>Register</span>
      </div>
    </div>
  );
};

export default NavBar;
