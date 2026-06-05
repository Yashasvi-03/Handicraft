import React from "react";
import { menu_list } from "../assets/handicraft product/assets";
import all_image from "../assets/handicraft product/All.jpg";

const ExploreMenu = ({ category, setCategory }) => {

  const allMenuList = [{ menu_name: "All", menu_image: all_image }, ...menu_list]; // Use all_image for "All"
  return (
    <div className="w-full max-w-6xl mx-auto px-4">
        <h1 className="text-2xl font-semibold mt-5">Feature products</h1>
        <p className="mt-2 text-xl font-sans text-orange-300">Chossing from a diverse menu featuring a detactable array of handicraft.</p>
      <div className="overflow-x-scroll whitespace-nowrap scrollbar-hide py-4">
        <div className="flex justify-start items-center gap-4 md:gap-6">
          {allMenuList.map((item, index) => {
            return <div onClick={()=>setCategory(prev=>prev===item.menu_name?"All":item.menu_name)} key={index} className="flex flex-col items-center p-2 min-w-[120px] md:min-w-[220px] cursor-pointer">
              <img className={category===item.menu_name? "rounded-full h-[80px] w-[80px] md:h-[120px] md:w-[120px] transition-0.2s border-4  border-orange-800 p-1 object-cover ":"rounded-full h-[80px] w-[80px] md:h-[120px] md:w-[120px]   transition-0.2s object-cover"} src={item.menu_image} alt={item.menu_name} />
              <p className="text-center text-sm md:text-lg font-semibold mt-2 leading-tight">{item.menu_name}</p>
            </div>;
          })}
        </div>
      </div>
      <hr className="mt-3 text-[#e2e2e2] h-4 " />
    </div>
  );
};

export default ExploreMenu;
