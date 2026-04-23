import React from 'react'
// import image1 from "../Assetss/image1.avif"
import { MdDeleteForever } from "react-icons/md";
import { useDispatch } from 'react-redux';
import { DecrementQty, IncrementQty, RemoveItem } from '../redux/cartSlice';

const Card2 = ({ name, id, price, image, qty }) => {
  let dispatch=useDispatch()
  return (
    <div className="flex justify-between items-center border-2 bg-white shadow-lg rounded-xl p-2 w-[90%] ml-5">

      {/*image part */}
      <div className=''>
        <img className='rounded-xl h-[100px] w-[150px]' src={image} alt="" />
      </div>

      {/* Items name part * quantity +, - */}
      <div className='-ml-8 mt-4'>

        <div className='text-sm font-semibold text-center'>
          {name}
        </div>

        <div className="w-[80px] h-[25px] flex rounded-lg overflow-hidden shadow-md border-2 border-green-400 text-lg font-semibold items-center">

          {/* Minus Button */}
          <button className="flex-1 bg-white flex justify-center items-center text-green-500 hover:bg-red-300 transition" onClick={()=>dispatch(DecrementQty(id))}>
            -
          </button>

          {/* Quantity */}
          <span className="flex-[1.5] bg-slate-200 flex justify-center items-center text-green-600">
            {qty}
          </span>

          {/* Plus Button */}
          <button className="flex-1 bg-white flex justify-center items-center text-green-500 hover:bg-green-300 transition"   onClick={() => dispatch(IncrementQty(id))}>
            +
          </button>

        </div>
      </div>

      {/* Cost & Delete part */}
      <div className='mt-3 text-green-400'>
        <div className='font-semibold'>
          Rs{price}/-
        </div>
        <div className='text-2xl ml-4 text-red-500 cursor-pointer'>
          <MdDeleteForever onClick={()=>dispatch(RemoveItem(id))}/>
        </div>
      </div>

    </div>
  )
}

export default Card2