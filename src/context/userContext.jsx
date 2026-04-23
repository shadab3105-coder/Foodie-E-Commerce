import React, { createContext, useState } from 'react'
import { food_items } from '../food'
export const dataContext = createContext()   /*ye ek global data box jisa naam h dataContext or createContext ek function react ka jo global data box bnata h */

const userContext = ({children}) => {

  let [cate, setCate] = useState(food_items)
  let [input, setInput]=useState("")
  let [showCart, setShowCart] = useState(false)

  let data ={
    input,
    setInput,
    cate,
    setCate,
    showCart,
    setShowCart
  }

  return (
    <div>
      <dataContext.Provider value={data}>
        {children}
      </dataContext.Provider>
    </div>
  )
}

export default userContext