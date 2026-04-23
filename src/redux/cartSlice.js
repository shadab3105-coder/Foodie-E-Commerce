import { createSlice } from "@reduxjs/toolkit";   //step1 Slice create

const cartSlice = createSlice({
  name: "cart",
  initialState: [],
  reducers: {
    AddItem: (state, action) => { //AddItem ek reducer func h jo redux call krega jab hum dispatch AddItem likhenge
      const existingItem = state.find((item) => item.id === action.payload.id)
      if (existingItem) {
        existingItem.qty += 1   // 👉 already hai → qty badhao item cart pe click krne par
      } else {
        state.push({ ...action.payload, qty: 1 }) //is line ka mtlb State (cart array) me naya item add kar do
      }
    },

    RemoveItem: (state, action) => {
      return state.filter((item) => item.id !== action.payload)   //todo list mei bh aisa hi tha
    },

    IncrementQty: (state, action) => {
      const item = state.find((item) => item.id === action.payload)

      if (item) {
        item.qty += 1
      }
    },

    DecrementQty: (state, action) => {
      const item = state.find((item) => item.id === action.payload)

      if (item) {
        if (item.qty > 1) {
          item.qty -= 1
        } else {
          return state.filter((item) => item.id !== action.payload)
        }
      }
    }

  }
})

export const { AddItem, RemoveItem, IncrementQty, DecrementQty } = cartSlice.actions
export default cartSlice.reducer 