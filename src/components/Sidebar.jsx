import React from "react";
import { NavLink } from "react-router-dom";
import { assets } from "../assets/assets";

const Sidebar = () => {
  return (
    <div className="w-[60px] md:w-[200px] min-h-screen border-r border-gray-200">
      <div className="flex flex-col gap-4 pt-6 px-2 md:px-4 text-sm">
        <NavLink
          className={({ isActive }) =>
            `flex items-center gap-3 border border-gray-300 border-r-0 px-3 py-2.5 rounded-l transition-colors duration-200 ${
              isActive ? "bg-pink-50 border-pink-300" : "hover:bg-gray-50"
            }`
          }
          to={"/add"}
        >
          <img className="w-5 h-5 flex-shrink-0" src={assets.add_icon} alt="" />
          <p className="hidden md:block whitespace-nowrap">Add Items</p>
        </NavLink>

        <NavLink
          className={({ isActive }) =>
            `flex items-center gap-3 border border-gray-300 border-r-0 px-3 py-2.5 rounded-l transition-colors duration-200 ${
              isActive ? "bg-pink-50 border-pink-300" : "hover:bg-gray-50"
            }`
          }
          to={"/list"}
        >
          <img
            className="w-5 h-5 flex-shrink-0"
            src={assets.order_icon}
            alt=""
          />
          <p className="hidden md:block whitespace-nowrap">List Items</p>
        </NavLink>

        <NavLink
          className={({ isActive }) =>
            `flex items-center gap-3 border border-gray-300 border-r-0 px-3 py-2.5 rounded-l transition-colors duration-200 ${
              isActive ? "bg-pink-50 border-pink-300" : "hover:bg-gray-50"
            }`
          }
          to={"/orders"}
        >
          <img
            className="w-5 h-5 flex-shrink-0"
            src={assets.order_icon}
            alt=""
          />
          <p className="hidden md:block whitespace-nowrap">Orders</p>
        </NavLink>
      </div>
    </div>
  );
};

export default Sidebar;
// import React from "react";
// import { NavLink } from "react-router-dom";
// import { assets } from "../assets/assets";

// const Sidebar = () => {
//   return (
//     <>
//       {/* Desktop Sidebar (على الجانب) */}
//       <div className="hidden md:block w-[200px] min-h-screen border-r border-gray-200">
//         <div className="flex flex-col gap-4 pt-6 px-4 text-sm">
//           <NavLink
//             className={({ isActive }) =>
//               `flex items-center gap-3 border border-gray-300 border-r-0 px-3 py-2.5 rounded-l transition-colors duration-200 ${
//                 isActive ? "bg-pink-50 border-pink-300" : "hover:bg-gray-50"
//               }`
//             }
//             to={"/add"}
//           >
//             <img className="w-5 h-5 flex-shrink-0" src={assets.add_icon} alt="" />
//             <p className="whitespace-nowrap">Add Items</p>
//           </NavLink>

//           <NavLink
//             className={({ isActive }) =>
//               `flex items-center gap-3 border border-gray-300 border-r-0 px-3 py-2.5 rounded-l transition-colors duration-200 ${
//                 isActive ? "bg-pink-50 border-pink-300" : "hover:bg-gray-50"
//               }`
//             }
//             to={"/list"}
//           >
//             <img className="w-5 h-5 flex-shrink-0" src={assets.order_icon} alt="" />
//             <p className="whitespace-nowrap">List Items</p>
//           </NavLink>

//           <NavLink
//             className={({ isActive }) =>
//               `flex items-center gap-3 border border-gray-300 border-r-0 px-3 py-2.5 rounded-l transition-colors duration-200 ${
//                 isActive ? "bg-pink-50 border-pink-300" : "hover:bg-gray-50"
//               }`
//             }
//             to={"/orders"}
//           >
//             <img className="w-5 h-5 flex-shrink-0" src={assets.order_icon} alt="" />
//             <p className="whitespace-nowrap">Orders</p>
//           </NavLink>
//         </div>
//       </div>

//       {/* Mobile Bottom Navigation (في الأسفل) */}
//       <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-50">
//         <div className="flex items-center justify-around h-16 px-2">
          
//           <NavLink
//             className={({ isActive }) =>
//               `flex flex-col items-center justify-center gap-1 px-4 py-2 rounded-lg min-w-[70px] transition-all duration-200 ${
//                 isActive
//                   ? "text-pink-600 bg-pink-50"
//                   : "text-gray-600 active:bg-gray-100"
//               }`
//             }
//             to={"/add"}
//           >
//             {({ isActive }) => (
//               <>
//                 {isActive && (
//                   <span className="absolute top-0 w-12 h-1 bg-pink-600 rounded-b-full"></span>
//                 )}
//                 <img
//                   className={`w-6 h-6 transition-transform ${
//                     isActive && "scale-110"
//                   }`}
//                   src={assets.add_icon}
//                   alt=""
//                 />
//                 <span className="text-[10px] font-medium">Add</span>
//               </>
//             )}
//           </NavLink>

//           <NavLink
//             className={({ isActive }) =>
//               `flex flex-col items-center justify-center gap-1 px-4 py-2 rounded-lg min-w-[70px] transition-all duration-200 ${
//                 isActive
//                   ? "text-pink-600 bg-pink-50"
//                   : "text-gray-600 active:bg-gray-100"
//               }`
//             }
//             to={"/list"}
//           >
//             {({ isActive }) => (
//               <>
//                 {isActive && (
//                   <span className="absolute top-0 w-12 h-1 bg-pink-600 rounded-b-full"></span>
//                 )}
//                 <img
//                   className={`w-6 h-6 transition-transform ${
//                     isActive && "scale-110"
//                   }`}
//                   src={assets.order_icon}
//                   alt=""
//                 />
//                 <span className="text-[10px] font-medium">List</span>
//               </>
//             )}
//           </NavLink>

//           <NavLink
//             className={({ isActive }) =>
//               `flex flex-col items-center justify-center gap-1 px-4 py-2 rounded-lg min-w-[70px] transition-all duration-200 ${
//                 isActive
//                   ? "text-pink-600 bg-pink-50"
//                   : "text-gray-600 active:bg-gray-100"
//               }`
//             }
//             to={"/orders"}
//           >
//             {({ isActive }) => (
//               <>
//                 {isActive && (
//                   <span className="absolute top-0 w-12 h-1 bg-pink-600 rounded-b-full"></span>
//                 )}
//                 <img
//                   className={`w-6 h-6 transition-transform ${
//                     isActive && "scale-110"
//                   }`}
//                   src={assets.order_icon}
//                   alt=""
//                 />
//                 <span className="text-[10px] font-medium">Orders</span>
//               </>
//             )}
//           </NavLink>
          
//         </div>
//       </div>
//     </>
//   );
// };

// export default Sidebar;
