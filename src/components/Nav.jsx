

import React, { useContext, useEffect } from 'react'
import { MdOutlineFastfood } from "react-icons/md";
import { IoSearch } from "react-icons/io5";
import { IoCartSharp } from "react-icons/io5";
import { dataContext } from '../context/userContext';
import { food_items } from '../food';
import { useSelector } from 'react-redux';


const Nav = () => {

  let { input, setInput, cate, setCate, showCart, setShowCart } = useContext(dataContext)
  useEffect(() => {
    let newList = food_items.filter((item) =>
      item.food_name.toLowerCase().includes(input.toLowerCase())
    )

    setCate(newList)
  }, [input])

   let items=useSelector(state=>state.cart)
   console.log(items);  // for checking work or not in log
   

  return (
    <div className=' w-full h-[80px] flex items-center px-6 gap-10 justify-between'>

      {/* Logo */}
      <div className='bg-white p-3 rounded-xl shadow'>
        <MdOutlineFastfood className='text-3xl text-green-500' />
      </div>

      {/* Search Bar */}
      <form onSubmit={(e) => e.preventDefault()} className='flex items-center bg-white rounded-xl shadow px-4 py-2 w-[70%] h-[50px] '>
        <IoSearch className='text-green-400 text-xl mr-2' />
        <input
          type="text"
          placeholder='search your dish...'
          className='outline-none w-full '
          onChange={(e) => setInput(e.target.value)} value={input}
        />
      </form>

      {/* Cart Bar section*/}
      <div
        className="relative text-4xl bg-white p-2 rounded-xl text-green-500 cursor-pointer"
        onClick={() => setShowCart(true)}
      >
       
        <span className="absolute -top-1 -right-1 bg-green-500 text-white text-xs px-1.5 rounded-full">
          {items.length}
        </span>

        {/* Icon */}
        <IoCartSharp />
      </div>





    </div>
  )
}

export default Nav