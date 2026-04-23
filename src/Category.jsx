import { FaBorderAll } from "react-icons/fa6";
import { MdOutlineFreeBreakfast } from "react-icons/md";
import { TbSoupFilled } from "react-icons/tb";
import { GiChopsticks } from "react-icons/gi";
import { PiForkKnifeDuotone } from "react-icons/pi";
import { CiPizza } from "react-icons/ci";
import { IoIosIceCream } from "react-icons/io";


export const Category = [
  {
    id:1,
    name:"All",
    icon: <FaBorderAll className="w-[60px] h-[60px] text-green-600 font-"/>
  },

  {
    id:2,
    name:"breakfast",
    icon: <MdOutlineFreeBreakfast className="w-[60px] h-[60px] text-green-600 font-"/>

  },

  {
    id:3,
    name:"soups",
    icon: <TbSoupFilled className="w-[60px] h-[60px] text-green-600 font-"/>

  },
  {
    id:4,
    name:"pasta",
    icon: <GiChopsticks className="w-[60px] h-[60px] text-green-600 font-"/>

  },

  {
    id:5,
    name:"main_course",
    icon: <PiForkKnifeDuotone className="w-[60px] h-[60px] text-green-600 font-"/>

  },

  {
    id:6,
    name:"pizza",
    icon: <CiPizza className="w-[60px] h-[60px] text-green-600 font-"/>

  },
  
  {
    id:8,
    name:"desert",
    icon: <IoIosIceCream className="w-[60px] h-[60px] text-green-600 font-"/>
  }
]

