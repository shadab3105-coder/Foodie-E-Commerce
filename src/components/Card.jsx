import React from 'react'
// import image1 from "../Assetss/image1.avif"


import { LuLeafyGreen } from "react-icons/lu";
import { GiRoastChicken } from "react-icons/gi";
import { useDispatch } from 'react-redux';
import { AddItem } from '../redux/cartSlice';
import { toast } from 'react-toastify';


const Card = ({ name, image, id, price, type }) => {

  let dispatch=useDispatch()

  return (

    <div className="mt-2 bg-white rounded-2xl shadow-lg p-2 h-[320px] w-[270px]
border-4 border-transparent transition-all duration-700  hover:border-green-400 hover:shadow-gray-700">
      <img className=' w-full h-[170px] object-cover rounded-xl' src={image} alt="" /> {/*images props*/}
      <h2 className='font-semibold mt-3 text-2xl'>{name}</h2>    {/*food names props*/}

      <div className='mt-2 flex justify-between text-green-800 font-semibold'>
        Rs {price} {/*Prices props*/}
        <div className='flex flex-row gap-2 mt-0.5'>
          {type==="veg" ? <LuLeafyGreen /> : <GiRoastChicken />   /*javascript if else wala */
 }
          <span className='-mt-1.5'>{type}</span> {/*veg/non-veg props*/}
        </div>
      </div>
      {/* <h3 className='flex justify-between'>Rs 499 <span>sa</span> <span>sa</span> </h3> */}
      <button onClick={()=>{dispatch(AddItem({id:id, name:name, price:price, image:image, qty:1}));
      toast.success("Item Added")
      }} className="transform hover:scale-105 p-2 mt-3 rounded text-black font-semibold bg-green-500 w-full transition duration-300">
        Add to Dish
      </button>
    </div>



  )
}

export default Card